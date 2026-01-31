import Link from "next/link"
import { MapPin, Download, ArrowRight, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SITE_CONFIG } from "@/lib/constants"
import { useTranslations } from "next-intl"

export function Hero() {
    const t = useTranslations('Hero');

    return (
        <section className="container flex min-h-[calc(100vh-4rem)] max-w-screen-xl flex-col items-center justify-center py-12 md:py-24">
            <Card className="relative w-full max-w-[600px] border-border/40 bg-card/60 p-8 text-center backdrop-blur-sm sm:p-12">
                {/* Avatar / Monogram */}
                <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full border border-accent/20 bg-accent/5 text-3xl font-bold text-accent shadow-[0_0_30px_-10px_hsl(var(--accent)/0.3)]">
                    JD
                    {/* Optional status indicator */}
                    <span className="absolute bottom-2 right-1 h-3 w-3 rounded-full bg-green-500 ring-4 ring-card" />
                </div>

                {/* Name & Role */}
                <div className="mb-8 space-y-3">
                    <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
                        Jamshid
                    </h1>
                    <p className="font-medium tracking-wide text-accent uppercase text-balance">
                        {t('role')}
                    </p>
                </div>

                {/* Location */}
                <div className="mb-8 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{t('location')}</span>
                    </div>
                    <span className="hidden text-border sm:inline">|</span>
                    <span>{t('remote')}</span>
                </div>

                {/* Bio */}
                <p className="mx-auto mb-10 max-w-md text-muted-foreground text-balance sm:text-lg">
                    {t('bio')}
                </p>

                {/* Actions */}
                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
                    <Button
                        asChild
                        size="lg"
                        className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90"
                    >
                        <Link href="/projects">
                            {t('viewProjects')} <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>

                    <Button
                        asChild
                        variant="outline"
                        size="lg"
                        className="w-full sm:w-auto"
                    >
                        <Link href="/contact">
                            {t('contactMe')}
                        </Link>
                    </Button>

                    <div className="flex w-full flex-wrap justify-center gap-2 sm:w-auto">
                        {SITE_CONFIG.cvAvailable ? (
                            <>
                                <Button
                                    asChild
                                    variant="ghost"
                                    size="lg"
                                    className="flex-1 sm:flex-none text-muted-foreground hover:text-foreground"
                                >
                                    <Link href={SITE_CONFIG.cvPath} target="_blank" rel="noopener noreferrer">
                                        <ExternalLink className="mr-2 h-4 w-4" /> {t('viewCv')}
                                    </Link>
                                </Button>
                                <Button
                                    asChild
                                    variant="ghost"
                                    size="lg"
                                    className="flex-1 sm:flex-none text-muted-foreground hover:text-foreground"
                                >
                                    <a href={SITE_CONFIG.cvPath} download>
                                        <Download className="mr-2 h-4 w-4" /> {t('downloadCv')}
                                    </a>
                                </Button>
                            </>
                        ) : (
                            <Button
                                variant="ghost"
                                size="lg"
                                disabled
                                className="w-full text-muted-foreground opacity-50"
                                aria-disabled="true"
                            >
                                {t('cvUnavailable')}
                            </Button>
                        )}
                    </div>
                </div>
            </Card>
        </section>
    )
}
