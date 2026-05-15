export interface ProjectGalleryImage {
    imageUrl: string
    imageWebPUrl?: string
    thumbnailUrl?: string
}

export interface Project {
    id?: string
    slug: string
    title: string
    description: string
    overview?: string
    detailStyle?: 'pso' | 'overview'
    details: {
        problem: string
        solution: string
        outcome: string
    }
    technologies: string[]
    githubUrl?: string
    liveUrl?: string
    imageUrl?: string
    imageWebPUrl?: string
    imageAVIFUrl?: string
    thumbnailUrl?: string
    images?: ProjectGalleryImage[]
    status?: 'draft' | 'published' | 'archived'
}

export interface SkillGroup {
    title: string
    iconName: string
    skills: string[]
}

export interface ContentDetail {
    title: string
    description: string
    details: string
    problem: string
    solution: string
    outcome: string
}

export interface LocalizedContent {
    en: ContentDetail
    uz: ContentDetail
    ru: ContentDetail
}

export const emptyLocalizedContent = (): LocalizedContent => ({
    en: { title: '', description: '', details: '', problem: '', solution: '', outcome: '' },
    uz: { title: '', description: '', details: '', problem: '', solution: '', outcome: '' },
    ru: { title: '', description: '', details: '', problem: '', solution: '', outcome: '' },
})
