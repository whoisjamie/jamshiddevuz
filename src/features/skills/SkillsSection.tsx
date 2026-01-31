import { Server, Layout, Cloud, Database, Terminal, Settings } from "lucide-react"
import { Section } from "@/components/common/Section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skillGroups = [
    {
        title: "Backend",
        icon: Server,
        skills: ["Go", "Node.js", "NestJS", "Python", "gRPC", "REST APIs"],
    },
    {
        title: "Frontend",
        icon: Layout,
        skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Shadcn/UI"],
    },
    {
        title: "Infrastructure",
        icon: Cloud,
        skills: ["Docker", "Kubernetes", "AWS", "Terraform", "CI/CD"],
    },
    {
        title: "Databases",
        icon: Database,
        skills: ["PostgreSQL", "Redis", "MongoDB", "Elasticsearch"],
    },
    {
        title: "Tools & Environment",
        icon: Terminal,
        skills: ["Git", "Linux", "Nginx", "Grafana", "Prometheus"],
    },
]

import { useTranslations } from "next-intl"

export function SkillsSection() {
    const t = useTranslations('Sections.Skills')
    return (
        <Section
            id="skills"
            title={t('title')}
            subtitle={t('subtitle')}
        >
            <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
                {skillGroups.map((group) => (
                    <Card key={group.title} className="flex flex-col border-border/40 bg-card/60 backdrop-blur-sm transition-colors hover:border-accent/30">
                        <CardHeader className="flex flex-row items-center gap-3 space-y-0 pb-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                                <group.icon className="h-5 w-5 text-accent" />
                            </div>
                            <CardTitle className="text-lg font-semibold">{group.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                {group.skills.map((skill) => (
                                    <Badge
                                        key={skill}
                                        variant="secondary"
                                        className="bg-muted/50 px-3 py-1 text-sm font-normal text-muted-foreground hover:bg-accent/10 hover:text-accent"
                                    >
                                        {skill}
                                    </Badge>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </Section>
    )
}
