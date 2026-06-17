import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from 'next';
import type { RemotePattern } from 'next/dist/shared/lib/image-config';

const withNextIntl = createNextIntlPlugin();

const isDev = process.env.NODE_ENV !== 'production';

const devImagePatterns: RemotePattern[] = [
    { protocol: 'http', hostname: 'localhost' },
    { protocol: 'http', hostname: '127.0.0.1' },
];

const nextConfig: NextConfig = {
    output: 'standalone',
    async headers() {
        const apiOrigins = [
            'https://api.jamshiddev.uz',
            ...(isDev ? ['http://localhost:8080', 'http://localhost:*', 'http://127.0.0.1:8080', 'http://127.0.0.1:*'] : []),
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
            ...(isDev ? devImagePatterns : []),
            { protocol: 'https', hostname: 'api.jamshiddev.uz' },
            { protocol: 'https', hostname: 'jamshiddev.uz' },
            { protocol: 'https', hostname: 'cdn-images-1.medium.com' },
            { protocol: 'https', hostname: 'miro.medium.com' },
            { protocol: 'https', hostname: 'medium.com' },
        ],
        dangerouslyAllowLocalIP: isDev,
        qualities: [75, 90, 95, 100],
    },
};

export default withNextIntl(nextConfig);
