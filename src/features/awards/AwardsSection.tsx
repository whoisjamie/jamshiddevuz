import { Trophy, Star, Megaphone, GitPullRequest, Users, Lightbulb } from "lucide-react"
import { Section } from "@/components/common/Section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const awards = [
    {
        title: "Hackathon Winner",
        organization: "Fintech Innovation 2024",
        year: "2024",
        description: "First place for building a real-time fraud detection engine using AI.",
        icon: Trophy,
    },
    {
        title: "Startup Grant Recipient",
        organization: "Uzbekistan Innovation Fund",
        year: "2023",
        description: "Awarded seed funding to develop a scalable education platform.",
        icon: Lightbulb,
    },
    {
        title: "Guest Speaker",
        organization: "Backend Architecture Meetup",
        year: "2023",
        description: "Presented on 'Scaling High-Throughput Systems with Go'.",
        icon: Megaphone,
    },
    {
        title: "Top Contributor",
        organization: "Open Source Initiative",
        year: "2022",
        description: "Recognized for significant contributions to core infrastructure tools.",
        icon: GitPullRequest,
    },
    {
        title: "Community Lead",
        organization: "Tashkent Dev Community",
        year: "2021-Present",
        description: "Organizing monthly workshops and mentoring junior developers.",
        icon: Users,
    },
]

import { useTranslations } from "next-intl"

export function AwardsSection() {
    const t = useTranslations('Sections.Awards')
    return (
        <Section
            id="awards"
            title={t('title')}
            subtitle={t('subtitle')}
        >
            <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {awards.map((award, index) => (
                    <Card key={index} className="flex flex-col border-border/40 bg-card/60 backdrop-blur-sm transition-all hover:border-accent/30">
                        <CardHeader className="pb-3">
                            <div className="mb-3 flex items-start justify-between">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                                    <award.icon className="h-5 w-5 text-accent" />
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
                        <CardContent>
                            <p className="text-sm leading-relaxed text-muted-foreground">
                                {award.description}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </Section>
    )
}
