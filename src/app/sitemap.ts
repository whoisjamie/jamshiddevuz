import { MetadataRoute } from 'next'
import { routing } from '@/navigation'
import { siteUrl } from '@/lib/seo'
import { getProjects } from '@/lib/services/api-service'

const staticPaths = ['', '/projects', '/skills', '/about', '/blog', '/contact']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const staticEntries = routing.locales.flatMap(locale =>
        staticPaths.map(path => ({
            url: `${siteUrl}/${locale}${path}`,
            lastModified: new Date(),
            changeFrequency: (path === '' ? 'weekly' : 'monthly') as 'weekly' | 'monthly',
            priority: path === '' ? 1 : 0.8,
        }))
    )

    let projectEntries: MetadataRoute.Sitemap = []
    try {
        const projects = await getProjects('en')
        projectEntries = routing.locales.flatMap(locale =>
            projects.map(project => ({
                url: `${siteUrl}/${locale}/projects/${project.slug}`,
                lastModified: new Date(),
                changeFrequency: 'monthly' as const,
                priority: 0.7,
            }))
        )
    } catch {
        // silently skip if API is unavailable during build
    }

    return [...staticEntries, ...projectEntries]
}
