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
        <div className="pt-10">
            <ContactSection />
        </div>
    )
}
