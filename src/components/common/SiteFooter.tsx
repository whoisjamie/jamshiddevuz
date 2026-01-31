import { useTranslations } from "next-intl"
import { Container } from "@/components/common/Container"
import { Logo } from "@/components/common/Logo"
import { NavLink } from "@/components/common/NavLink"
import { SITE_CONFIG } from "@/lib/constants"

export function SiteFooter() {
    const t = useTranslations('Footer')
    const currentYear = new Date().getFullYear()

    return (
        <footer className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <Container className="flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
                <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
                    <Logo variant="mark" className="h-6 w-6" />
                    <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                        {t('copyright', { year: currentYear })}
                    </p>
                </div>
                <div className="flex gap-4">
                    <NavLink href="#" aria-label="GitHub">{t('github')}</NavLink>
                    <NavLink href="#" aria-label="LinkedIn">{t('linkedin')}</NavLink>
                    <NavLink href="#" aria-label="X">{t('x')}</NavLink>
                    {SITE_CONFIG.cvAvailable && (
                        <NavLink href={SITE_CONFIG.cvPath} download>{t('cv')}</NavLink>
                    )}
                </div>
            </Container>
        </footer>
    )
}
