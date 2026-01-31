import { BackgroundSection } from '@/features/background/BackgroundSection'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: 'Navigation' })
    return {
        title: `${t('background')} | Jamshidbek`,
    }
}

export default function AboutPage() {
    return (
        <div className="pt-20">
            <BackgroundSection />
        </div>
    )
}
