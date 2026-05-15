"use client"

import { use, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Save } from "lucide-react"

import { ContentStatus, getProject, createProject, updateProject } from "@/lib/services/admin-service"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { LocalizedContent, emptyLocalizedContent } from "@/types/project"

const LANGUAGES = [
    { code: 'en', label: 'English' },
    { code: 'uz', label: 'Uzbek' },
    { code: 'ru', label: 'Russian' },
] as const

type LanguageCode = (typeof LANGUAGES)[number]['code']

export default function ProjectFormPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter()
    const { id } = use(params)
    const isNew = id === 'new'

    const [loading, setLoading] = useState(false)
    const [fetching, setFetching] = useState(!isNew)
    const [activeLang, setActiveLang] = useState<LanguageCode>('en')
    const [slug, setSlug] = useState("")
    const [technologies, setTechnologies] = useState("")
    const [githubUrl, setGithubUrl] = useState("")
    const [liveUrl, setLiveUrl] = useState("")
    const [isFeatured, setIsFeatured] = useState(false)
    const [status, setStatus] = useState<ContentStatus>("draft")
    const [imageFile, setImageFile] = useState<File | null>(null)
    const [currentImageUrl, setCurrentImageUrl] = useState("")
    const [content, setContent] = useState<LocalizedContent>(() => emptyLocalizedContent())
    const [dirty, setDirty] = useState(false)
    const [error, setError] = useState("")
    const [previewImage, setPreviewImage] = useState("")

    useEffect(() => {
        if (isNew) {
            return
        }

        let active = true
        const fetchProject = async () => {
            const project = await getProject(id)
            if (!active) return

            if (project) {
                setSlug(project.slug)
                setTechnologies(project.technologies.join(", "))
                setGithubUrl(project.github_url || "")
                setLiveUrl(project.live_url || "")
                setIsFeatured(project.is_featured)
                setStatus(project.status)
                setCurrentImageUrl(project.image_url || "")
                setPreviewImage(project.image_url || "")
                setContent(project.content)
            }
            setFetching(false)
        }

        void fetchProject()
        return () => {
            active = false
        }
    }, [id, isNew])

    useEffect(() => {
        if (!dirty) return
        const handleBeforeUnload = (event: BeforeUnloadEvent) => {
            event.preventDefault()
        }
        window.addEventListener("beforeunload", handleBeforeUnload)
        return () => window.removeEventListener("beforeunload", handleBeforeUnload)
    }, [dirty])

    useEffect(() => {
        return () => {
            if (previewImage.startsWith("blob:")) {
                URL.revokeObjectURL(previewImage)
            }
        }
    }, [previewImage])

    const handleContentChange = (field: keyof LocalizedContent[LanguageCode], value: string) => {
        setDirty(true)
        if (isNew && activeLang === "en" && field === "title" && !slug) {
            setSlug(slugify(value))
        }
        setContent(prev => ({
            ...prev,
            [activeLang]: {
                ...prev[activeLang],
                [field]: value,
            },
        }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")
        if (!slug || !content.en.title || !content.en.description) {
            setError("Slug, English title, and English description are required.")
            return
        }
        setLoading(true)

        const formData = new FormData()
        formData.append("slug", slug)
        formData.append("technologies", technologies)
        formData.append("github_url", githubUrl)
        formData.append("live_url", liveUrl)
        formData.append("is_featured", String(isFeatured))
        formData.append("status", status)
        if (imageFile) {
            formData.append("image_file", imageFile)
        }

        LANGUAGES.forEach(lang => {
            const data = content[lang.code]
            formData.append(`title_${lang.code}`, data.title)
            formData.append(`description_${lang.code}`, data.description)
            formData.append(`problem_${lang.code}`, data.problem)
            formData.append(`solution_${lang.code}`, data.solution)
            formData.append(`outcome_${lang.code}`, data.outcome)
        })

        const success = isNew
            ? await createProject(formData)
            : await updateProject(id, formData)

        if (success) {
            setDirty(false)
            router.push("/admin/projects")
            router.refresh()
        } else {
            alert("Failed to save project")
            setLoading(false)
        }
    }

    if (fetching) {
        return <div>Loading...</div>
    }

    const activeContent = content[activeLang]
    return (
        <div className="space-y-6 max-w-4xl mx-auto pb-10">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/admin/projects">
                        <ArrowLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <h1 className="text-2xl font-bold">{isNew ? "Create Project" : "Edit Project"}</h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                <Card>
                    <CardContent className="pt-6 space-y-4">
                        <div className="grid gap-4 sm:grid-cols-3">
                            <div className="space-y-2">
                                <Label htmlFor="slug">Slug</Label>
                                <Input
                                    id="slug"
                                    value={slug}
                                    onChange={e => { setSlug(e.target.value); setDirty(true) }}
                                    placeholder="android-clean-architecture"
                                    pattern="[a-z0-9]+(-[a-z0-9]+)*"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="technologies">Technologies</Label>
                                <Input
                                    id="technologies"
                                    value={technologies}
                                    onChange={e => { setTechnologies(e.target.value); setDirty(true) }}
                                    placeholder="Kotlin, Android, PostgreSQL"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="status">Status</Label>
                                <select
                                    id="status"
                                    value={status}
                                    onChange={e => { setStatus(e.target.value as ContentStatus); setDirty(true) }}
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                                >
                                    <option value="draft">Draft</option>
                                    <option value="published">Published</option>
                                    <option value="archived">Archived</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="githubUrl">GitHub URL</Label>
                                <Input
                                    id="githubUrl"
                                    value={githubUrl}
                                    onChange={e => { setGithubUrl(e.target.value); setDirty(true) }}
                                    placeholder="https://github.com/..."
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="liveUrl">Live Demo URL</Label>
                                <Input
                                    id="liveUrl"
                                    value={liveUrl}
                                    onChange={e => { setLiveUrl(e.target.value); setDirty(true) }}
                                    placeholder="https://..."
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-3 rounded-md border p-3">
                            <input
                                id="isFeatured"
                                type="checkbox"
                                checked={isFeatured}
                                onChange={e => { setIsFeatured(e.target.checked); setDirty(true) }}
                                className="h-4 w-4"
                            />
                            <Label htmlFor="isFeatured">Feature this project</Label>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="image">Project Image</Label>
                            <Input
                                id="image"
                                type="file"
                                accept="image/png,image/jpeg,image/webp,image/gif"
                                onChange={e => {
                                    const file = e.target.files?.[0] || null
                                    setImageFile(file)
                                    setPreviewImage(file ? URL.createObjectURL(file) : currentImageUrl)
                                    setDirty(true)
                                }}
                                className="cursor-pointer"
                            />
                            {previewImage && (
                                <div className="relative h-32 w-full overflow-hidden rounded-md border sm:w-64">
                                    <Image src={previewImage} alt="" fill sizes="256px" className="object-cover" unoptimized={previewImage.startsWith("blob:")} />
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <div className="border-b px-6 py-2 bg-muted/30 flex gap-2 overflow-x-auto">
                        {LANGUAGES.map(lang => (
                            <button
                                key={lang.code}
                                type="button"
                                onClick={() => setActiveLang(lang.code)}
                                className={`px-4 py-2 text-sm font-medium rounded-t-md transition-colors ${activeLang === lang.code
                                    ? "bg-background text-primary border-t border-x border-b-transparent translate-y-[1px]"
                                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                                    }`}
                            >
                                {lang.label}
                            </button>
                        ))}
                    </div>

                    <CardContent className="pt-6 space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor={`title-${activeLang}`}>Title ({activeLang.toUpperCase()})</Label>
                            <Input
                                id={`title-${activeLang}`}
                                value={activeContent.title}
                                onChange={e => handleContentChange('title', e.target.value)}
                                placeholder="Project Title"
                                required={activeLang === 'en'}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor={`description-${activeLang}`}>Description ({activeLang.toUpperCase()})</Label>
                            <Textarea
                                id={`description-${activeLang}`}
                                value={activeContent.description}
                                onChange={e => handleContentChange('description', e.target.value)}
                                placeholder="Short description..."
                                rows={3}
                                required={activeLang === 'en'}
                            />
                        </div>

                        <div className="grid gap-4 md:grid-cols-3">
                            <div className="space-y-2">
                                <Label htmlFor={`problem-${activeLang}`}>Problem ({activeLang.toUpperCase()})</Label>
                                <Textarea
                                    id={`problem-${activeLang}`}
                                    value={activeContent.problem}
                                    onChange={e => handleContentChange('problem', e.target.value)}
                                    rows={4}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor={`solution-${activeLang}`}>Solution ({activeLang.toUpperCase()})</Label>
                                <Textarea
                                    id={`solution-${activeLang}`}
                                    value={activeContent.solution}
                                    onChange={e => handleContentChange('solution', e.target.value)}
                                    rows={4}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor={`outcome-${activeLang}`}>Outcome ({activeLang.toUpperCase()})</Label>
                                <Textarea
                                    id={`outcome-${activeLang}`}
                                    value={activeContent.outcome}
                                    onChange={e => handleContentChange('outcome', e.target.value)}
                                    rows={4}
                                />
                            </div>
                        </div>

                        <div className="rounded-md border bg-muted/20 p-4">
                            <div className="mb-2 flex items-center justify-between gap-3">
                                <p className="text-sm font-medium">Live Preview</p>
                                <span className="rounded-full bg-secondary px-2 py-0.5 text-xs capitalize text-secondary-foreground">{status}</span>
                            </div>
                            <h2 className="text-lg font-semibold">{activeContent.title || "Project title"}</h2>
                            <p className="mt-1 text-sm text-muted-foreground">{activeContent.description || "Project description preview"}</p>
                            <div className="mt-3 grid gap-2 text-sm md:grid-cols-3">
                                <p><strong>Problem:</strong> {activeContent.problem || "Not set"}</p>
                                <p><strong>Solution:</strong> {activeContent.solution || "Not set"}</p>
                                <p><strong>Outcome:</strong> {activeContent.outcome || "Not set"}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {error && <p className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}

                <div className="flex justify-end gap-4">
                    <Button variant="outline" asChild>
                        <Link href="/admin/projects">Cancel</Link>
                    </Button>
                    <Button type="submit" disabled={loading} className="min-w-[120px]">
                        {loading ? "Saving..." : (
                            <>
                                <Save className="mr-2 h-4 w-4" /> Save Project
                            </>
                        )}
                    </Button>
                </div>
            </form>
        </div>
    )
}

function slugify(value: string) {
    return value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
}
