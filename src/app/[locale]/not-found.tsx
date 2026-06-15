import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { Button } from '@/components/ui/button'

export default function NotFoundPage() {
    const t = useTranslations('NotFound')
    const locale = useLocale()

    return (
        <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-24 text-center">
            <p className="text-7xl font-bold tracking-tight text-accent">404</p>
            <div className="space-y-2">
                <h1 className="text-2xl font-semibold">{t('title')}</h1>
                <p className="max-w-md text-muted-foreground">{t('description')}</p>
            </div>
            <Button asChild>
                <Link href={`/${locale}`}>{t('backHome')}</Link>
            </Button>
        </div>
    )
}
