import { GraduationCap, Briefcase, Calendar, MapPin } from "lucide-react"
import { Section } from "@/components/common/Section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useTranslations } from "next-intl"

export function BackgroundSection() {
    const t = useTranslations('Sections.Background')
    return (
        <Section
            id="background"
            title={t('title')}
            subtitle={t('subtitle')}
        >
            <div className="grid gap-8 lg:grid-cols-2">
                {/* Education Column */}
                <div className="space-y-6">
                    <div className="flex items-center gap-2">
                        <GraduationCap className="h-6 w-6 text-accent" />
                        <h3 className="text-2xl font-bold">{t('educationTitle')}</h3>
                    </div>

                    <Card className="border-border/40 bg-card/60 backdrop-blur-sm">
                        <CardContent className="p-6">
                            <div className="relative space-y-8 border-l-2 border-muted pl-6">
                                {/* Education Item 1 */}
                                <div className="relative">
                                    <span className="absolute -left-[29px] top-1 h-4 w-4 rounded-full border-2 border-accent bg-background" />
                                    <div className="space-y-1">
                                        <h4 className="text-lg font-semibold">{t('education.masters.degree')}</h4>
                                        <p className="text-accent">{t('education.masters.school')}</p>
                                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                                            <span className="flex items-center gap-1">
                                                <Calendar className="h-3 w-3" /> {t('education.masters.year')}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <MapPin className="h-3 w-3" /> {t('education.masters.location')}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Education Item 2 */}
                                <div className="relative">
                                    <span className="absolute -left-[29px] top-1 h-4 w-4 rounded-full border-2 border-accent bg-background" />
                                    <div className="space-y-1">
                                        <h4 className="text-lg font-semibold">{t('education.bachelors.degree')}</h4>
                                        <p className="text-accent">{t('education.bachelors.school')}</p>
                                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                                            <span className="flex items-center gap-1">
                                                <Calendar className="h-3 w-3" /> {t('education.bachelors.year')}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <MapPin className="h-3 w-3" /> {t('education.bachelors.location')}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Experience Column */}
                <div className="space-y-6">
                    <div className="flex items-center gap-2">
                        <Briefcase className="h-6 w-6 text-accent" />
                        <h3 className="text-2xl font-bold">{t('experienceTitle')}</h3>
                    </div>

                    <Card className="border-border/40 bg-card/60 backdrop-blur-sm">
                        <CardContent className="p-6">
                            <div className="relative space-y-10 border-l-2 border-muted pl-6">
                                {/* Experience Item 1 */}
                                <div className="relative">
                                    {/* Active highlight dot */}
                                    <span className="absolute -left-[29px] top-1 h-4 w-4 rounded-full bg-accent ring-4 ring-background" />
                                    <div className="space-y-2">
                                        <h4 className="text-lg font-semibold">
                                            {t('experience.stripe.role')} <span className="text-muted-foreground">{t('experience.stripe.company')}</span>
                                        </h4>
                                        <Badge variant="secondary" className="rounded-sm text-xs font-normal">
                                            {t('experience.stripe.year')}
                                        </Badge>
                                        <p className="border-l-2 border-accent/20 pl-4 text-sm leading-relaxed text-muted-foreground">
                                            {t('experience.stripe.description')}
                                        </p>
                                    </div>
                                </div>

                                {/* Experience Item 2 */}
                                <div className="relative">
                                    <span className="absolute -left-[29px] top-1 h-4 w-4 rounded-full border-2 border-accent bg-background" />
                                    <div className="space-y-2">
                                        <h4 className="text-lg font-semibold">
                                            {t('experience.uber.role')} <span className="text-muted-foreground">{t('experience.uber.company')}</span>
                                        </h4>
                                        <Badge variant="secondary" className="rounded-sm text-xs font-normal">
                                            {t('experience.uber.year')}
                                        </Badge>
                                        <p className="border-l-2 border-muted pl-4 text-sm leading-relaxed text-muted-foreground">
                                            {t('experience.uber.description')}
                                        </p>
                                    </div>
                                </div>

                                {/* Experience Item 3 */}
                                <div className="relative">
                                    <span className="absolute -left-[29px] top-1 h-4 w-4 rounded-full border-2 border-accent bg-background" />
                                    <div className="space-y-2">
                                        <h4 className="text-lg font-semibold">
                                            {t('experience.shopify.role')} <span className="text-muted-foreground">{t('experience.shopify.company')}</span>
                                        </h4>
                                        <Badge variant="secondary" className="rounded-sm text-xs font-normal">
                                            {t('experience.shopify.year')}
                                        </Badge>
                                        <p className="border-l-2 border-muted pl-4 text-sm leading-relaxed text-muted-foreground">
                                            {t('experience.shopify.description')}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </Section>
    )
}
