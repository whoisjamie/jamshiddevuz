import { Link } from "@/navigation"
import { MapPin, Download, ArrowRight, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MorphingCard } from "./MorphingCard"
import { Card } from "@/components/ui/card"
import { SITE_CONFIG } from "@/lib/constants"
import { useTranslations } from "next-intl"

export function Hero() {
    const t = useTranslations('Hero');

    return (
        <section className="container mx-auto px-6 sm:px-8 flex flex-1 flex-col items-center justify-center py-12 max-w-screen-xl">
            <div className="grid w-full gap-8 lg:grid-cols-2 lg:gap-12 items-center">
                {/* Left: Content */}
                <div className="flex flex-col justify-center space-y-6 text-center lg:text-left">
                    <div className="space-y-4">
                        <div className="inline-block rounded-full bg-accent/10 px-3 py-1 text-sm font-medium text-accent">
                            {t('role')}
                        </div>
                        <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-6xl md:text-7xl">
                            Jamshidbek <br className="hidden lg:block" />
                            <span className="text-accent">Boynazarov</span>
                        </h1>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground lg:justify-start">
                        <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4 text-accent" />
                            <span>{t('location')}</span>
                        </div>
                        <span className="hidden h-1 w-1 rounded-full bg-border sm:block" />
                        <span>{t('remote')}</span>
                    </div>

                    <p className="mx-auto max-w-md text-lg text-muted-foreground text-balance lg:mx-0">
                        {t('bio')}
                    </p>

                    <div className="flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                        <Button asChild size="lg" className="h-12 w-full min-w-[140px] px-8 text-base bg-accent text-accent-foreground hover:bg-accent/90 sm:w-auto">
                            <Link href="/projects">
                                {t('viewProjects')} <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>

                        <div className="flex w-full gap-2 sm:w-auto">
                            <Button asChild variant="outline" size="lg" className="h-12 flex-1 sm:w-auto">
                                <Link href="/contact">
                                    {t('contactMe')}
                                </Link>
                            </Button>
                        </div>
                    </div>

                    {/* CV Actions - Separate row/group for cleaner look */}
                    <div className="flex items-center justify-center gap-4 text-sm lg:justify-start">
                        {SITE_CONFIG.cvAvailable && (
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Link
                                    href={SITE_CONFIG.cvPath}
                                    target="_blank"
                                    className="flex items-center hover:text-foreground transition-colors"
                                >
                                    <ExternalLink className="mr-1 h-3.5 w-3.5" />
                                    {t('viewCv')}
                                </Link>
                                <span className="text-border">/</span>
                                <a
                                    href={SITE_CONFIG.cvPath}
                                    download
                                    className="flex items-center hover:text-foreground transition-colors"
                                >
                                    <Download className="mr-1 h-3.5 w-3.5" />
                                    {t('downloadCv')}
                                </a>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right: Visual/Image */}
                <div className="hidden items-center justify-center lg:flex">
                    <MorphingCard />
                </div>
            </div>
        </section>
    )
}
