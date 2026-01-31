import { ProjectsSection } from '@/features/projects/ProjectsSection'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: 'Navigation' })
    return {
        title: `${t('projects')} | Jamshidbek`,
    }
}

export default function ProjectsPage() {
    return (
        <div className="pt-20">
            <ProjectsSection />
        </div>
    )
}
