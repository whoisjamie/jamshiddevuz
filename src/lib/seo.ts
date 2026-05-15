import type { Metadata } from 'next'

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://jamshiddev.uz'

export function pageMetadata(title: string, description: string, path = '/'): Metadata {
    const url = `${siteUrl}${path}`
    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: {
            type: 'website',
            url,
            title,
            description,
            siteName: 'Jamshidbek Boynazarov',
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
        },
    }
}
