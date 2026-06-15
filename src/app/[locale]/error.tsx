'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { RotateCw } from 'lucide-react'
import { Button } from '@/components/ui/button'

// Catches render/data errors in any page under [locale]. The provider in
// layout.tsx is still mounted here, so translations are available.
export default function LocaleError({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    const t = useTranslations('Error')
    const locale = useLocale()

    useEffect(() => {
        console.error('Page error:', error)
    }, [error])

    return (
        <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-24 text-center">
            <div className="space-y-2">
                <h1 className="text-2xl font-semibold">{t('title')}</h1>
                <p className="max-w-md text-muted-foreground">{t('description')}</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
                <Button onClick={reset}>
                    <RotateCw className="mr-2 h-4 w-4" />
                    {t('retry')}
                </Button>
                <Button variant="outline" asChild>
                    <Link href={`/${locale}`}>{t('backHome')}</Link>
                </Button>
            </div>
        </div>
    )
}
