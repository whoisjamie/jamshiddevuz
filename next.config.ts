import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from 'next';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
    output: 'standalone',
    async headers() {
        const apiOrigins = [
            'https://api.jamshiddev.uz',
            'http://localhost:8080',
            'http://localhost:*',
        ].join(' ')

        const csp = [
            "default-src 'self'",
            "script-src 'self' 'unsafe-inline'",
            "style-src 'self' 'unsafe-inline'",
            `img-src 'self' blob: data: ${apiOrigins} https://cdn-images-1.medium.com https://miro.medium.com https://medium.com`,
            `connect-src 'self' ${apiOrigins}`,
            "font-src 'self'",
            "frame-ancestors 'none'",
            "object-src 'none'",
            "base-uri 'self'",
        ].join('; ')

        return [
            {
                source: '/:path*',
                headers: [
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'X-Frame-Options', value: 'DENY' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
                    { key: 'Content-Security-Policy', value: csp },
                ],
            },
        ];
    },
    images: {
        remotePatterns: [
            { protocol: 'http', hostname: 'localhost' },
            { protocol: 'http', hostname: '127.0.0.1' },
            { protocol: 'https', hostname: 'api.jamshiddev.uz' },
            { protocol: 'https', hostname: 'jamshiddev.uz' },
            { protocol: 'https', hostname: 'cdn-images-1.medium.com' },
            { protocol: 'https', hostname: 'miro.medium.com' },
            { protocol: 'https', hostname: 'medium.com' },
        ],
    },
};

export default withNextIntl(nextConfig);
