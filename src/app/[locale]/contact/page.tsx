import { ContactSection } from '@/features/contact/ContactSection'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: 'Navigation' })
    return {
        title: `${t('contact')} | Jamshidbek`,
    }
}

export default function ContactPage() {
    return (
        <div className="flex flex-1 flex-col justify-center">
            <ContactSection />
        </div>
    )
}
