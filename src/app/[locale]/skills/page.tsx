import { SkillsSection } from '@/features/skills/SkillsSection'
import { AwardsSection } from '@/features/awards/AwardsSection'
import { pageMetadata } from '@/lib/seo'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: 'Navigation' })
    return pageMetadata(`${t('skills')} | Jamshidbek`, 'Technical skills, tools, awards, and engineering highlights.', `/${locale}/skills`)
}

export default function SkillsPage() {
    return (
        <div className="space-y-10 pt-4">
            <SkillsSection />
            <AwardsSection />
        </div>
    )
}
