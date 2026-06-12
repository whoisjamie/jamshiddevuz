import { Project, SkillGroup } from '@/types/project'

interface ApiProjectImage {
    image_url: string
    image_webp_url?: string
    thumbnail_url?: string
}

interface ApiProject {
    id: string
    slug: string
    title: string
    description: string
    overview?: string
    detail_style?: 'pso' | 'overview'
    problem: string
    solution: string
    outcome: string
    technologies: string[]
    github_url?: string
    live_url?: string
    image_url?: string
    image_webp_url?: string
    image_avif_url?: string
    thumbnail_url?: string
    images?: ApiProjectImage[]
    status?: 'draft' | 'published' | 'archived'
}

export interface Award {
    id: string
    year: string
    organization: string
    iconName: string
    title: string
    description: string
    certificateUrl?: string
    certificateType?: string
    certificateName?: string
}

interface ApiAward {
    id: string
    year: string
    organization: string
    icon_name: string
    title: string
    description: string
    certificate_url?: string
    certificate_type?: string
    certificate_name?: string
}

const fallbackProjects: Project[] = [
    {
        slug: 'android-clean-architecture-starter',
        title: 'Android Clean Architecture Starter',
        description: 'A production-ready Android starter focused on maintainable feature modules.',
        details: {
            problem: 'Small teams often outgrow single-module Android apps and struggle to keep features isolated.',
            solution: 'Built a Kotlin starter with MVVM, repository boundaries, dependency injection, and clear module ownership.',
            outcome: 'Reduced project setup time and gave teams a stable base for shipping Android features faster.',
        },
        technologies: ['Kotlin', 'Android', 'Jetpack Compose', 'Hilt', 'Room'],
        githubUrl: 'https://github.com/jamie10x',
    },
    {
        slug: 'event-reservation-platform',
        title: 'Event Reservation Platform',
        description: 'Reservation and management tools for wedding and event operations.',
        details: {
            problem: 'Venue teams needed a reliable way to coordinate bookings, customer details, and internal workflows.',
            solution: 'Built Telegram bots, web interfaces, and backend services for reservation management.',
            outcome: 'Improved booking visibility and reduced manual coordination for event operations.',
        },
        technologies: ['Go', 'Telegram Bot API', 'PostgreSQL', 'Docker'],
    },
]

const fallbackAwards: Award[] = [
    {
        id: 'dongseo-software-engineering',
        title: 'Software Engineering Graduate',
        organization: 'Dongseo University',
        year: '2025',
        description: 'Completed a Bachelor of Science in Software Engineering in Busan, South Korea.',
        iconName: 'graduation',
    },
    {
        id: 'tashkent-dev-community',
        title: 'Community Contributor',
        organization: 'Tashkent Dev Community',
        year: '2024',
        description: 'Supported local developers through mentoring, technical discussions, and practical project guidance.',
        iconName: 'users',
    },
]

const API_TIMEOUT_MS = 2500

function timeoutSignal() {
    return AbortSignal.timeout(API_TIMEOUT_MS)
}

export async function getProjects(locale: string): Promise<Project[]> {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL

    if (!apiUrl) {
        return fallbackProjects
    }

    try {
        const res = await fetch(`${apiUrl}/api/v1/projects?lang=${locale}`, {
            next: { revalidate: 3600 },
            signal: timeoutSignal(),
        })

        if (!res.ok) return fallbackProjects

        const data: unknown = await res.json()
        if (!Array.isArray(data)) return fallbackProjects

        return data.map((item) => mapApiProject(item as ApiProject, apiUrl))
    } catch (error) {
        console.error('Error fetching projects from API:', error)
        return fallbackProjects
    }
}

function mapApiProject(project: ApiProject, apiUrl: string): Project {
    return {
        id: project.id,
        slug: project.slug,
        title: project.title,
        description: project.description,
        overview: project.overview,
        detailStyle: project.detail_style ?? 'pso',
        details: {
            problem: project.problem,
            solution: project.solution,
            outcome: project.outcome,
        },
        technologies: project.technologies || [],
        githubUrl: project.github_url,
        liveUrl: project.live_url,
        imageUrl: project.image_webp_url
            ? `${apiUrl}${project.image_webp_url}`
            : project.image_url ? `${apiUrl}${project.image_url}` : undefined,
        imageWebPUrl: project.image_webp_url ? `${apiUrl}${project.image_webp_url}` : undefined,
        imageAVIFUrl: project.image_avif_url ? `${apiUrl}${project.image_avif_url}` : undefined,
        thumbnailUrl: project.thumbnail_url ? `${apiUrl}${project.thumbnail_url}` : undefined,
        images: (project.images ?? []).map((img: ApiProjectImage) => ({
            imageUrl: img.image_webp_url
                ? `${apiUrl}${img.image_webp_url}`
                : `${apiUrl}${img.image_url}`,
            imageWebPUrl: img.image_webp_url ? `${apiUrl}${img.image_webp_url}` : undefined,
            thumbnailUrl: img.thumbnail_url ? `${apiUrl}${img.thumbnail_url}` : undefined,
        })),
        status: project.status,
    }
}

export async function getProjectBySlug(slug: string, locale: string): Promise<Project | null> {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL
    if (!apiUrl) return null

    try {
        const res = await fetch(`${apiUrl}/api/v1/projects/${slug}?lang=${locale}`, {
            next: { revalidate: 3600 },
            signal: timeoutSignal(),
        })
        if (!res.ok) return null
        const data: unknown = await res.json()
        return mapApiProject(data as ApiProject, apiUrl)
    } catch (error) {
        console.error('Error fetching project by slug:', error)
        return null
    }
}

const staticSkillGroups: SkillGroup[] = [
    { title: 'Mobile Development', iconName: 'Smartphone', skills: ['Android SDK', 'Kotlin', 'Java', 'Jetpack Compose', 'Flutter', 'Clean Architecture', 'MVVM/MVI', 'Coroutines', 'Dagger/Hilt', 'Retrofit'] },
    { title: 'Programming Languages', iconName: 'Code2', skills: ['Kotlin', 'Java', 'Python', 'Go', 'JavaScript', 'SQL'] },
    { title: 'Backend & Systems', iconName: 'Server', skills: ['Python (Django/FastAPI)', 'Go', 'REST APIs', 'System Design', 'Microservices'] },
    { title: 'Databases', iconName: 'Database', skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'SQLite', 'Room'] },
    { title: 'Frontend (Foundational)', iconName: 'Layout', skills: ['HTML/CSS', 'JavaScript', 'React', 'Next.js'] },
    { title: 'Tools & DevOps', iconName: 'Terminal', skills: ['Git', 'CI/CD', 'Docker', 'Gradle', 'Android Studio'] },
]

export async function getSkills(): Promise<SkillGroup[]> {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL
    if (!apiUrl) return staticSkillGroups

    try {
        const res = await fetch(`${apiUrl}/api/v1/settings/skills`, {
            next: { revalidate: 3600 },
            signal: timeoutSignal(),
        })
        if (!res.ok) return staticSkillGroups
        const data: unknown = await res.json()
        if (!Array.isArray(data) || data.length === 0) return staticSkillGroups
        return data as SkillGroup[]
    } catch {
        return staticSkillGroups
    }
}

export async function getAwards(locale: string): Promise<Award[]> {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL

    if (!apiUrl) {
        return fallbackAwards
    }

    try {
        const res = await fetch(`${apiUrl}/api/v1/awards?lang=${locale}`, {
            next: { revalidate: 3600 },
            signal: timeoutSignal(),
        })

        if (!res.ok) return fallbackAwards

        const data: unknown = await res.json()
        if (!Array.isArray(data)) return fallbackAwards

        return data.map((item) => {
            const award = item as ApiAward
            return {
                id: award.id,
                title: award.title,
                organization: award.organization,
                year: award.year,
                description: award.description,
                iconName: award.icon_name,
                certificateUrl: award.certificate_url ? `${apiUrl}${award.certificate_url}` : undefined,
                certificateType: award.certificate_type,
                certificateName: award.certificate_name,
            }
        })
    } catch (error) {
        console.error('Error fetching awards from API:', error)
        return fallbackAwards
    }
}
