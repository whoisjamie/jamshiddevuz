import { Server, Layout, Database, Terminal, Smartphone, Code2, Wrench, Globe, Cpu, BookOpen } from "lucide-react"
import { getTranslations } from "next-intl/server"

import { Section } from "@/components/common/Section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getSkills } from "@/lib/services/api-service"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Smartphone,
    Code2,
    Server,
    Database,
    Layout,
    Terminal,
    Wrench,
    Globe,
    Cpu,
    BookOpen,
}

export async function SkillsSection() {
    const t = await getTranslations('Sections.Skills')
    const skillGroups = await getSkills()

    return (
        <Section
            id="skills"
            title={t('title')}
            subtitle={t('subtitle')}
        >
            <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
                {skillGroups.map((group) => {
                    const Icon = iconMap[group.iconName] ?? Code2
                    return (
                        <Card key={group.title} className="flex flex-col border-border/40 bg-card/60 backdrop-blur-sm transition-colors hover:border-accent/30">
                            <CardHeader className="flex flex-row items-center gap-3 space-y-0 pb-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                                    <Icon className="h-5 w-5 text-accent" />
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
                    )
                })}
            </div>
        </Section>
    )
}
