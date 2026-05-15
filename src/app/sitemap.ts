import { MetadataRoute } from 'next'
import { routing } from '@/navigation'
import { siteUrl } from '@/lib/seo'

const paths = ['', '/projects', '/skills', '/about', '/blog', '/contact']

export default function sitemap(): MetadataRoute.Sitemap {
    return routing.locales.flatMap(locale =>
        paths.map(path => ({
            url: `${siteUrl}/${locale}${path}`,
            lastModified: new Date(),
            changeFrequency: path === '' ? 'weekly' : 'monthly',
            priority: path === '' ? 1 : 0.8,
        }))
    )
}
