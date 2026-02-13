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
            throw new Error(`Failed to fetch projects: ${res.status} ${res.statusText}`)
        }

        const data: ApiProject[] = await res.json()

        // Map API response to internal Project interface
        return data.map((item) => ({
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
        console.error('Error fetching projects from API, falling back to static content:', error)
        return staticProjects
    }
}
