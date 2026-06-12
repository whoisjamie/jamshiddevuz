import { MetadataRoute } from 'next'
import { routing } from '@/navigation'
import { siteUrl, languageAlternates } from '@/lib/seo'
import { getProjects } from '@/lib/services/api-service'

const staticPaths = ['', '/projects', '/skills', '/about', '/blog', '/contact']

function localizedEntries(path: string, priority: number, changeFrequency: 'weekly' | 'monthly'): MetadataRoute.Sitemap {
    const languages = languageAlternates(path)
    return routing.locales.map(locale => ({
        url: `${siteUrl}/${locale}${path}`,
        changeFrequency,
        priority,
        alternates: { languages },
    }))
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const staticEntries = staticPaths.flatMap(path =>
        localizedEntries(path, path === '' ? 1 : 0.8, path === '' ? 'weekly' : 'monthly')
    )

    let projectEntries: MetadataRoute.Sitemap = []
    try {
        const projects = await getProjects('en')
        projectEntries = projects.flatMap(project =>
            localizedEntries(`/projects/${project.slug}`, 0.7, 'monthly')
        )
    } catch {
        // silently skip if API is unavailable during build
    }

    return [...staticEntries, ...projectEntries]
}
