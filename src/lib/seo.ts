import type { Metadata } from 'next'
import { routing } from '@/navigation'

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://jamshiddev.uz'

const ogLocales: Record<string, string> = {
    en: 'en_US',
    ru: 'ru_RU',
    uz: 'uz_UZ',
}

// Builds the hreflang map for a locale-less path like '/projects' or '/projects/my-slug'.
export function languageAlternates(path = ''): Record<string, string> {
    const languages = Object.fromEntries(
        routing.locales.map(locale => [locale, `${siteUrl}/${locale}${path}`])
    )
    languages['x-default'] = `${siteUrl}/${routing.defaultLocale}${path}`
    return languages
}

// `path` must NOT include the locale prefix; pass it separately.
export function pageMetadata(title: string, description: string, locale: string, path = ''): Metadata {
    const url = `${siteUrl}/${locale}${path}`
    return {
        metadataBase: new URL(siteUrl),
        title,
        description,
        alternates: {
            canonical: url,
            languages: languageAlternates(path),
        },
        openGraph: {
            type: 'website',
            url,
            title,
            description,
            siteName: 'Jamshidbek Boynazarov',
            locale: ogLocales[locale] ?? 'en_US',
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
        },
    }
}
