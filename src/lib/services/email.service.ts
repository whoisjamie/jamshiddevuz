import { Resend } from 'resend';

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL;
const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL;

// Created lazily so importing this module at build time doesn't require the key
let resendClient: Resend | null = null;
function getResend(): Resend {
    if (!resendClient) {
        resendClient = new Resend(RESEND_API_KEY);
    }
    return resendClient;
}

interface SendContactEmailParams {
    name: string;
    email: string;
    message: string;
    locale?: string;
}

const TEMPLATES: Record<string, (name: string) => { subject: string; html: string }> = {
    ru: (name) => ({
        subject: `Спасибо за ваше сообщение`,
        html: `
        <p>Привет ${name},</p>
        <p>Спасибо, что связались со мной через портфолио. Я получил ваше сообщение и отвечу вам в ближайшее время.</p>
        <br />
        <p>С уважением,</p>
        <p><strong>Джамшидбек Бойназаров</strong></p>
        <p>Mobile Developer / Software Engineer</p>
        `
    }),
    uz: (name) => ({
        subject: `Xabaringiz uchun rahmat`,
        html: `
        <p>Salom ${name},</p>
        <p>Portfolio orqali bog'langaningiz uchun rahmat. Xabaringizni qabul qildim va tez orada sizga javob qaytaraman.</p>
        <br />
        <p>Hurmat bilan,</p>
        <p><strong>Jamshidbek Boynazarov</strong></p>
        <p>Mobile Developer / Software Engineer</p>
        `
    }),
    en: (name) => ({
        subject: `Thanks for reaching out`,
        html: `
        <p>Hi ${name},</p>
        <p>Thanks for getting in touch through my portfolio. I've received your message and will get back to you as soon as possible.</p>
        <br />
        <p>Best regards,</p>
        <p><strong>Jamshidbek Boynazarov</strong></p>
        <p>Mobile Developer / Software Engineer</p>
        `
    })
};

export async function sendContactEmails({ name, email, message, locale = 'en' }: SendContactEmailParams) {
    // Validate Env Vars at runtime when function is called
    if (!RESEND_API_KEY) throw new Error("Missing RESEND_API_KEY");
    if (!CONTACT_FROM_EMAIL) throw new Error("Missing CONTACT_FROM_EMAIL");
    if (!CONTACT_TO_EMAIL) throw new Error("Missing CONTACT_TO_EMAIL");

    const timestamp = new Date().toLocaleString();
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message);
    const safeLocale = escapeHtml(locale);
    const template = TEMPLATES[locale] ? TEMPLATES[locale](safeName) : TEMPLATES['en'](safeName);

    const resend = getResend();

    try {
        // 1. Send Notification to Owner
        await resend.emails.send({
            from: `Jamshidbek Portfolio <${CONTACT_FROM_EMAIL}>`,
            to: CONTACT_TO_EMAIL,
            subject: `New message from jamshiddev.uz (${safeLocale.toUpperCase()})`,
            html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Language:</strong> ${safeLocale.toUpperCase()}</p>
        <p><strong>Time:</strong> ${timestamp}</p>
        <hr />
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-wrap;">${safeMessage}</p>
      `,
        });

        // 2. Send Auto-Reply to Sender
        await resend.emails.send({
            from: `Jamshidbek Portfolio <${CONTACT_FROM_EMAIL}>`,
            to: email, // Reply to the user
            subject: template.subject,
            html: template.html,
        });

        return { success: true };
    } catch (error) {
        console.error("Resend Error:", error);
        throw new Error("Failed to send emails");
    }
}

function escapeHtml(value: string) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}
