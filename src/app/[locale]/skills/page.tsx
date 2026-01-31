import { SkillsSection } from '@/features/skills/SkillsSection'
import { AwardsSection } from '@/features/awards/AwardsSection'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: 'Navigation' })
    return {
        title: `${t('skills')} | Jamshidbek`,
    }
}

export default function SkillsPage() {
    return (
        <div className="space-y-10 pt-20">
            <SkillsSection />
            {/* Awards fit well with skills/achievements */}
            <AwardsSection />
        </div>
    )
}
