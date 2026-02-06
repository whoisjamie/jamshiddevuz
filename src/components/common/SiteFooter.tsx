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
            <Container className="grid grid-cols-1 items-center gap-4 py-8 md:h-24 md:grid-cols-3 md:py-0">
                <div className="flex items-center justify-center md:justify-start">
                    <Logo variant="mark" className="h-6 w-6" />
                </div>

                <p className="order-last text-center text-sm leading-loose text-muted-foreground md:order-none">
                    &copy; {currentYear} jamshiddev.uz
                </p>

                <div className="flex items-center justify-center gap-4 md:justify-end">
                    <NavLink href={SITE_CONFIG.links.github} aria-label="GitHub">{t('github')}</NavLink>
                    <NavLink href={SITE_CONFIG.links.linkedin} aria-label="LinkedIn">{t('linkedin')}</NavLink>
                    <NavLink href={SITE_CONFIG.links.telegram} aria-label="Telegram">{t('telegram')}</NavLink>
                    <NavLink href={SITE_CONFIG.links.twitter} aria-label="X">{t('x')}</NavLink>
                    {SITE_CONFIG.cvAvailable && (
                        <NavLink href={SITE_CONFIG.cvPath} download>{t('cv')}</NavLink>
                    )}
                </div>
            </Container>
        </footer>
    )
}
