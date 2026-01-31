export interface Project {
    slug: string
    title: string
    description: string
    details: {
        problem: string
        solution: string
        outcome: string
    }
    technologies: string[]
    githubUrl?: string
    liveUrl?: string
    imageUrl?: string // Placeholder for now
}
