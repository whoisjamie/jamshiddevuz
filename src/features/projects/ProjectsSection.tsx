import Link from "next/link"
import { ArrowUpRight, ArrowRight, Github, AlertCircle, CheckCircle2, Zap, FileText } from "lucide-react"

import { Section } from "@/components/common/Section"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getProjects } from "@/lib/services/api-service"
import { ProjectImageViewer } from "@/features/projects/ProjectImageViewer"
import { getLocale, getTranslations } from "next-intl/server"

export async function ProjectsSection() {
    const t = await getTranslations('Sections.Projects')
    const td = await getTranslations('ProjectDetail')
    const locale = await getLocale()

    const projects = await getProjects(locale) || []

    if (projects.length === 0) {
        return (
            <Section id="projects" title={t('title')} subtitle={t('subtitle')}>
                <div className="rounded-xl border border-dashed border-border/60 py-16 text-center text-muted-foreground">
                    <p>No projects available at the moment.</p>
                </div>
            </Section>
        )
    }

    return (
        <Section id="projects" title={t('title')} subtitle={t('subtitle')}>
            <div className="grid items-start gap-6 md:gap-8 lg:grid-cols-2">
                {projects.map((project, index) => {
                    const isOverview = project.detailStyle === "overview"
                    const pso = [
                        { key: "problem", Icon: AlertCircle, label: td('problem'), value: project.details.problem },
                        { key: "solution", Icon: Zap, label: td('builtWith'), value: project.details.solution },
                        { key: "outcome", Icon: CheckCircle2, label: td('outcome'), value: project.details.outcome },
                    ].filter(item => item.value?.trim())

                    const hasSummary = isOverview ? Boolean(project.overview?.trim()) : pso.length > 0

                    return (
                        <Card
                            key={project.slug}
                            className="flex flex-col overflow-hidden border-border/40 bg-card/60 pt-0 transition-all hover:border-accent/50 hover:shadow-lg"
                        >
                            <ProjectImageViewer
                                heroUrl={project.imageUrl}
                                heroAlt={project.title}
                                gallery={project.images}
                                index={index}
                                variant="card"
                            />

                            <CardHeader>
                                <CardTitle className="text-xl">
                                    <Link
                                        href={`/${locale}/projects/${project.slug}`}
                                        className="transition-colors hover:text-accent"
                                    >
                                        {project.title}
                                    </Link>
                                </CardTitle>
                                <CardDescription className="line-clamp-2 text-base">
                                    {project.description}
                                </CardDescription>
                            </CardHeader>

                            <CardContent className="flex flex-1 flex-col gap-6">
                                {/* Summary: overview paragraph OR populated PSO items only */}
                                {hasSummary && (
                                    isOverview ? (
                                        <div className="flex gap-3 rounded-lg bg-muted/30 p-4 text-sm">
                                            <FileText className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                                            <p className="leading-relaxed text-muted-foreground line-clamp-4">
                                                {project.overview}
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="space-y-4 rounded-lg bg-muted/30 p-4 text-sm">
                                            {pso.map(({ key, Icon, label, value }) => (
                                                <div key={key} className="flex gap-3">
                                                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                                                    <div>
                                                        <span className="font-semibold text-foreground">{label}</span>
                                                        <p className="mt-1 leading-relaxed text-muted-foreground line-clamp-2">{value}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )
                                )}

                                {/* Tech stack */}
                                {project.technologies.length > 0 && (
                                    <div className="mt-auto flex flex-wrap gap-2">
                                        {project.technologies.map(tech => (
                                            <Badge key={tech} variant="secondary" className="font-normal text-muted-foreground">
                                                {tech}
                                            </Badge>
                                        ))}
                                    </div>
                                )}
                            </CardContent>

                            <CardFooter className="flex flex-wrap gap-2">
                                <Button asChild variant="ghost" size="sm" className="text-accent hover:text-accent/80">
                                    <Link href={`/${locale}/projects/${project.slug}`}>
                                        {t('details')} <ArrowRight className="ml-1 h-3 w-3" />
                                    </Link>
                                </Button>

                                {project.liveUrl && (
                                    <Button asChild size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                                        <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                            {td('liveDemo')} <ArrowUpRight className="ml-1 h-3 w-3" />
                                        </Link>
                                    </Button>
                                )}

                                {project.githubUrl && (
                                    <Button asChild variant="outline" size="sm">
                                        <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                                            {td('github')} <Github className="ml-1 h-3 w-3" />
                                        </Link>
                                    </Button>
                                )}
                            </CardFooter>
                        </Card>
                    )
                })}
            </div>
        </Section>
    )
}
