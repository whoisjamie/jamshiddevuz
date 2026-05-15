import { BackgroundSection } from '@/features/background/BackgroundSection'
import { pageMetadata } from '@/lib/seo'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: 'Navigation' })
    return pageMetadata(`${t('background')} | Jamshidbek`, 'Education, work history, and professional background.', `/${locale}/about`)
}

export default function AboutPage() {
    return (
        <div className="pt-4">
            <BackgroundSection />
        </div>
    )
}
