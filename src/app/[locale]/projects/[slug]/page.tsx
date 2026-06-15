import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, Github, AlertCircle, CheckCircle2, Zap, FileText } from "lucide-react"
import type { Metadata } from "next"

import { getProjectBySlug } from "@/lib/services/api-service"
import { pageMetadata } from "@/lib/seo"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ProjectImageViewer } from "@/features/projects/ProjectImageViewer"
import { getLocale, getTranslations } from "next-intl/server"

interface Props {
    params: Promise<{ locale: string; slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    const locale = await getLocale()
    const project = await getProjectBySlug(slug, locale)
    if (!project) return {}
    return pageMetadata(
        `${project.title} | Jamshidbek Boynazarov`,
        project.description,
        locale,
        `/projects/${slug}`,
    )
}

export default async function ProjectDetailPage({ params }: Props) {
    const { slug } = await params
    const locale = await getLocale()
    const t = await getTranslations('ProjectDetail')
    const project = await getProjectBySlug(slug, locale)

    if (!project) {
        notFound()
    }

    const isPSO = project.detailStyle !== "overview"

    return (
        <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
            {/* Back link */}
            <div className="mb-8">
                <Button variant="ghost" size="sm" asChild>
                    <Link href={`/${locale}/projects`} className="flex items-center gap-2">
                        <ArrowLeft className="h-4 w-4" />
                        {t('allProjects')}
                    </Link>
                </Button>
            </div>

            {/* Hero image / gallery */}
            <div className="mb-8 overflow-hidden rounded-xl border border-border/40 shadow-sm">
                <ProjectImageViewer
                    heroUrl={project.imageUrl}
                    heroAlt={project.title}
                    gallery={project.images}
                    index={0}
                    variant="detail"
                />
            </div>

            {/* Header */}
            <div className="mb-6 space-y-3">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{project.title}</h1>
                <p className="text-lg text-muted-foreground leading-relaxed">{project.description}</p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 pt-1">
                    {project.technologies.map(tech => (
                        <Badge key={tech} variant="secondary" className="font-normal text-muted-foreground">
                            {tech}
                        </Badge>
                    ))}
                </div>
            </div>

            {/* Detail style: PSO or Overview */}
            {isPSO ? (
                <div className="mb-8 space-y-4 rounded-xl border border-border/40 bg-muted/20 p-6">
                    {project.details.problem && (
                        <div className="flex gap-4">
                            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                            <div>
                                <p className="font-semibold text-foreground">{t('problem')}</p>
                                <p className="mt-1 leading-relaxed text-muted-foreground">{project.details.problem}</p>
                            </div>
                        </div>
                    )}
                    {project.details.solution && (
                        <div className="flex gap-4">
                            <Zap className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                            <div>
                                <p className="font-semibold text-foreground">{t('builtWith')}</p>
                                <p className="mt-1 leading-relaxed text-muted-foreground">{project.details.solution}</p>
                            </div>
                        </div>
                    )}
                    {project.details.outcome && (
                        <div className="flex gap-4">
                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                            <div>
                                <p className="font-semibold text-foreground">{t('outcome')}</p>
                                <p className="mt-1 leading-relaxed text-muted-foreground">{project.details.outcome}</p>
                            </div>
                        </div>
                    )}
                </div>
            ) : project.overview ? (
                <div className="mb-8 flex gap-4 rounded-xl border border-border/40 bg-muted/20 p-6">
                    <FileText className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <p className="leading-relaxed text-muted-foreground">{project.overview}</p>
                </div>
            ) : null}

            {/* CTA buttons — only shown when the project actually has a link */}
            {(project.liveUrl || project.githubUrl) && (
                <div className="flex flex-wrap gap-4">
                    {project.liveUrl && (
                        <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                            <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                {t('liveDemo')} <ArrowUpRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    )}
                    {project.githubUrl && (
                        <Button asChild variant="outline">
                            <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                                {t('github')} <Github className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    )}
                </div>
            )}
        </main>
    )
}
