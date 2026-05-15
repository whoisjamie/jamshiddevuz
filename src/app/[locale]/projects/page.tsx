import { ProjectsSection } from '@/features/projects/ProjectsSection'
import { pageMetadata } from '@/lib/seo'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: 'Navigation' })
    return pageMetadata(`${t('projects')} | Jamshidbek`, 'Selected portfolio projects, engineering case studies, and technical outcomes.', `/${locale}/projects`)
}

export default function ProjectsPage() {
    return (
        <div className="pt-4">
            <ProjectsSection />
        </div>
    )
}
