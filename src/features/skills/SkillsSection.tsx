import { Server, Layout, Database, Terminal, Smartphone, Code2 } from "lucide-react"
import { Section } from "@/components/common/Section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skillGroups = [
    {
        title: "Mobile Development",
        icon: Smartphone,
        skills: ["Android SDK", "Kotlin", "Java", "Jetpack Compose", "Flutter", "Clean Architecture", "MVVM/MVI", "Coroutines", "Dagger/Hilt", "Retrofit"],
    },
    {
        title: "Programming Languages",
        icon: Code2,
        skills: ["Kotlin", "Java", "Python", "Go", "JavaScript", "SQL"],
    },
    {
        title: "Backend & Systems",
        icon: Server,
        skills: ["Python (Django/FastAPI)", "Go", "REST APIs", "System Design", "Microservices"],
    },
    {
        title: "Databases",
        icon: Database,
        skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "SQLite", "Room"],
    },
    {
        title: "Frontend (Foundational)",
        icon: Layout,
        skills: ["HTML/CSS", "JavaScript", "React", "Next.js"],
    },
    {
        title: "Tools & DevOps",
        icon: Terminal,
        skills: ["Git", "CI/CD", "Docker", "Gradle", "Android Studio"],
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
