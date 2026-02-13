import { Project } from '@/types/project'
import { projects as staticProjects } from '@/content/projects'

interface ApiProject {
    id: number
    slug: string
    title: string
    description: string
    problem: string
    solution: string
    outcome: string
    technologies: string[]
    github_url?: string
    live_url?: string
    created_at: string
    updated_at: string
}

export async function getProjects(locale: string): Promise<Project[]> {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL

    if (!apiUrl) {
        console.warn('NEXT_PUBLIC_API_URL is not set. Using static content.')
        return staticProjects
    }

    try {
        const res = await fetch(`${apiUrl}/api/v1/projects?lang=${locale}`, {
            next: { revalidate: 3600 }, // Cache for 1 hour
        })

        if (!res.ok) {
            console.error(`API returned ${res.status}: ${res.statusText}`)
            return staticProjects
        }

        const data = await res.json()

        if (!Array.isArray(data)) {
            console.error('API response is not an array:', data)
            return staticProjects
        }

        if (data.length === 0) {
            console.warn('API returned empty list. Using static content as fallback.')
            const fallback = Array.isArray(staticProjects) ? staticProjects : []
            console.log('Using Fallback Projects:', fallback.length)
            return fallback
        }

        // Map API response to internal Project interface
        return data.map((item: ApiProject) => ({
            slug: item.slug,
            title: item.title,
            description: item.description,
            details: {
                problem: item.problem,
                solution: item.solution,
                outcome: item.outcome,
            },
            technologies: item.technologies || [],
            githubUrl: item.github_url,
            liveUrl: item.live_url,
        }))
    } catch (error) {
        console.error('Error fetching projects from API:', error)
        console.log('Static Projects Type:', typeof staticProjects)
        console.log('Static Projects IsArray:', Array.isArray(staticProjects))
        console.log('Static Projects Length:', staticProjects?.length)
        return Array.isArray(staticProjects) ? staticProjects : []
    }
}
