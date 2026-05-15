import Link from "next/link"
import { ArrowUpRight, Github, Code2, AlertCircle, CheckCircle2, Zap } from "lucide-react"
import Image from "next/image"

import { Section } from "@/components/common/Section"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
// import { projects } from "@/content/projects" // Removed static import
import { getProjects } from "@/lib/services/api-service" // Added service import

import { getLocale, getTranslations } from "next-intl/server"

export async function ProjectsSection() {
    const t = await getTranslations('Sections.Projects')
    const locale = await getLocale()


    const projects = await getProjects(locale) || []

    if (!projects || projects.length === 0) {
        return (
            <Section id="projects" title={t('title')} subtitle={t('subtitle')}>
                <div className="text-center py-12 text-muted-foreground">
                    <p>No projects available at the moment.</p>
                </div>
            </Section>
        )
    }

    return (
        <Section
            id="projects"
            title={t('title')}
            subtitle={t('subtitle')}
        >
            <div className="grid gap-6 md:gap-8 lg:grid-cols-2">
                {projects.map((project, index) => (
                    <Card
                        key={project.slug}
                        className="flex flex-col overflow-hidden border-border/40 bg-card/60 transition-all hover:border-accent/50 hover:shadow-md"
                    >
                            <div className="relative h-48 w-full overflow-hidden bg-muted/50 p-6">
                                {project.imageUrl ? (
                                    <Image
                                        src={project.imageUrl}
                                        alt={project.title}
                                        fill
                                        sizes="(min-width: 1024px) 50vw, 100vw"
                                        className="object-cover"
                                    />
                                ) : (
                                    <>
                                        <div className={cn(
                                            "absolute inset-0 bg-gradient-to-br opacity-10",
                                            index % 2 === 0 ? "from-accent to-background" : "from-primary to-background"
                                        )} />

                                        <div className="flex h-full w-full items-center justify-center rounded-md border border-border/50 bg-background/50 backdrop-blur-sm">
                                            <Code2 className="h-12 w-12 text-muted-foreground/40" />
                                        </div>
                                    </>
                                )}
	                        </div>

                        <CardHeader>
                            <CardTitle className="text-xl">{project.title}</CardTitle>
                            <CardDescription className="line-clamp-2 text-base">
                                {project.description}
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="flex-1 space-y-6">
                            {/* Problem/Solution/Outcome Grid */}
                            <div className="space-y-4 rounded-lg bg-muted/30 p-4 text-sm">
                                <div className="flex gap-3">
                                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                                    <div>
                                        <span className="font-semibold text-foreground">Problem</span>
                                        <p className="mt-1 text-muted-foreground leading-relaxed">{project.details.problem}</p>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <Zap className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                                    <div>
                                        <span className="font-semibold text-foreground">Built With</span>
                                        <p className="mt-1 text-muted-foreground leading-relaxed">{project.details.solution}</p>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                                    <div>
                                        <span className="font-semibold text-foreground">Outcome</span>
                                        <p className="mt-1 text-muted-foreground leading-relaxed">{project.details.outcome}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Tech Stack */}
                            <div className="flex flex-wrap gap-2">
                                {project.technologies.map((tech) => (
                                    <Badge key={tech} variant="secondary" className="font-normal text-muted-foreground">
                                        {tech}
                                    </Badge>
                                ))}
                            </div>
                        </CardContent>

                        <CardFooter className="flex gap-3">
                            {project.liveUrl ? (
                                <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                                    <Link href={project.liveUrl} target="_blank">
                                        Live Demo <ArrowUpRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                            ) : (
                                <Button disabled className="w-full opacity-50">Live Demo</Button>
                            )}

                            {project.githubUrl ? (
                                <Button asChild variant="outline" className="w-full">
                                    <Link href={project.githubUrl} target="_blank">
                                        GitHub <Github className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                            ) : (
                                <Button disabled variant="outline" className="w-full">GitHub</Button>
                            )}
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </Section>
    )
}
