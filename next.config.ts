import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from 'next';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
    output: 'standalone',
    async headers() {
        return [
            {
                source: '/:path*',
                headers: [
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'X-Frame-Options', value: 'DENY' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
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
