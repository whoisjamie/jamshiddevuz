import { Award, getAwards } from "@/lib/services/api-service"
import { Section } from "@/components/common/Section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getLocale, getTranslations } from "next-intl/server"
import { ExternalLink, GitPullRequest, GraduationCap, Lightbulb, Megaphone, Trophy, Users } from "lucide-react"

const iconMap = {
    trophy: Trophy,
    graduation: GraduationCap,
    lightbulb: Lightbulb,
    megaphone: Megaphone,
    git: GitPullRequest,
    users: Users,
}

function AwardIcon({ award }: { award: Award }) {
    const Icon = iconMap[award.iconName as keyof typeof iconMap] ?? Trophy
    return <Icon className="h-5 w-5 text-accent" />
}

export async function AwardsSection() {
    const t = await getTranslations('Sections.Awards')
    const locale = await getLocale()
    const awards = await getAwards(locale)

    return (
        <Section
            id="awards"
            title={t('title')}
            subtitle={t('subtitle')}
        >
            <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {awards.map((award) => (
                    <Card key={award.id} className="flex flex-col border-border/40 bg-card/60 backdrop-blur-sm transition-all hover:border-accent/30">
                        <CardHeader className="pb-3">
                            <div className="mb-3 flex items-start justify-between">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                                    <AwardIcon award={award} />
                                </div>
                                <Badge variant="secondary" className="font-normal text-muted-foreground">
                                    {award.year}
                                </Badge>
                            </div>
                            <CardTitle className="text-base font-semibold leading-tight">
                                {award.title}
                            </CardTitle>
                            <p className="text-sm font-medium text-accent">
                                {award.organization}
                            </p>
                        </CardHeader>
                        <CardContent className="flex flex-1 flex-col">
                            <p className="text-sm leading-relaxed text-muted-foreground">
                                {award.description}
                            </p>
                            {award.certificateUrl && (
                                <a
                                    href={award.certificateUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-medium text-accent hover:underline"
                                >
                                    View certificate
                                    <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </Section>
    )
}
