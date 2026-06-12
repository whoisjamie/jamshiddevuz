import { NextRequest, NextResponse } from 'next/server';
import { sendContactEmails } from '@/lib/services/email.service';
import { ContactRequest, ContactResponse } from '@/types/contact';

// Simple in-memory rate limit store: Map<IP, timestamps[]>
const rateLimit = new Map<string, number[]>();
const RATE_LIMIT_WINDOW = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;
const SWEEP_INTERVAL = 100; // sweep stale IPs every N requests
let requestsSinceSweep = 0;

function sweepStaleEntries(now: number) {
    for (const [ip, timestamps] of rateLimit) {
        if (timestamps.every(ts => now - ts >= RATE_LIMIT_WINDOW)) {
            rateLimit.delete(ip);
        }
    }
}

function isRateLimited(ip: string): boolean {
    const now = Date.now();

    if (++requestsSinceSweep >= SWEEP_INTERVAL) {
        requestsSinceSweep = 0;
        sweepStaleEntries(now);
    }

    const timestamps = rateLimit.get(ip) || [];
    const validTimestamps = timestamps.filter(ts => now - ts < RATE_LIMIT_WINDOW);

    if (validTimestamps.length >= MAX_REQUESTS) {
        return true;
    }

    validTimestamps.push(now);
    rateLimit.set(ip, validTimestamps);
    return false;
}

export async function POST(req: NextRequest) {
    try {
        // 1. Rate Limit
        const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
            || req.headers.get('x-real-ip')
            || 'unknown-ip';
        if (isRateLimited(ip)) {
            return NextResponse.json<ContactResponse>(
                { ok: false, error: 'Too many requests. Please try again later.' },
                { status: 429 }
            );
        }

        const body: ContactRequest = await req.json();
        const { name, email, message, locale, website } = body;

        // 2. Honeypot Check
        if (website && website.length > 0) {
            // Pretend success
            return NextResponse.json<ContactResponse>({ ok: true });
        }

        // 3. Input Validation
        if (!name || name.length < 2 || name.length > 80) {
            return NextResponse.json<ContactResponse>({ ok: false, error: 'Name must be between 2 and 80 characters.' }, { status: 400 });
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email) || email.length > 120) {
            return NextResponse.json<ContactResponse>({ ok: false, error: 'Invalid email address.' }, { status: 400 });
        }
        if (!message || message.length < 10 || message.length > 2000) {
            return NextResponse.json<ContactResponse>({ ok: false, error: 'Message must be between 10 and 2000 characters.' }, { status: 400 });
        }

        // 4. Send Emails via Service
        await sendContactEmails({ name, email, message, locale: normalizeLocale(locale) });

        return NextResponse.json<ContactResponse>({ ok: true });

    } catch (error) {
        console.error('Contact API Error:', error);
        return NextResponse.json<ContactResponse>(
            { ok: false, error: 'Internal server error.' },
            { status: 500 }
        );
    }
}

function normalizeLocale(locale: ContactRequest['locale']) {
    return locale === 'uz' || locale === 'ru' || locale === 'en' ? locale : 'en';
}
