export interface Experience {
    company: string
    role: string
    startDate: string
    endDate: string | 'Present'
    description: string
    achievements?: string[]
}
