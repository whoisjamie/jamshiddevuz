import { ContactSection } from '@/features/contact/ContactSection'
import { pageMetadata } from '@/lib/seo'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: 'Navigation' })
    return pageMetadata(`${t('contact')} | Jamshidbek`, 'Contact Jamshidbek Boynazarov for software engineering and mobile development work.', `/${locale}/contact`)
}

export default function ContactPage() {
    return (
        <div className="flex flex-1 flex-col justify-center">
            <ContactSection />
        </div>
    )
}
