"use client"

import { use, useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ChevronLeft, ChevronRight, ImagePlus, Save, Trash2, X } from "lucide-react"

import {
    ContentStatus,
    ProjectImage,
    getProject,
    createProject,
    updateProject,
    deleteProjectImage,
    reorderProjectImages,
} from "@/lib/services/admin-service"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { LocalizedContent, emptyLocalizedContent } from "@/types/project"
import { cn } from "@/lib/utils"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"

function buildImageSrc(path: string): string {
    if (!path) return ""
    if (path.startsWith("blob:") || path.startsWith("http")) return path
    return `${API_URL}${path}`
}

const LANGUAGES = [
    { code: "en", label: "English" },
    { code: "uz", label: "Uzbek" },
    { code: "ru", label: "Russian" },
] as const

type LanguageCode = (typeof LANGUAGES)[number]["code"]

export default function ProjectFormPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter()
    const { id } = use(params)
    const isNew = id === "new"

    const [loading, setLoading] = useState(false)
    const [fetching, setFetching] = useState(!isNew)
    const [activeLang, setActiveLang] = useState<LanguageCode>("en")
    const [slug, setSlug] = useState("")
    const [technologies, setTechnologies] = useState("")
    const [githubUrl, setGithubUrl] = useState("")
    const [liveUrl, setLiveUrl] = useState("")
    const [isFeatured, setIsFeatured] = useState(false)
    const [status, setStatus] = useState<ContentStatus>("draft")
    const [detailStyle, setDetailStyle] = useState<"pso" | "overview">("pso")

    // Hero image
    const [heroFile, setHeroFile] = useState<File | null>(null)
    const [currentHeroUrl, setCurrentHeroUrl] = useState("")
    const [heroPreview, setHeroPreview] = useState("")

    // Gallery: existing images loaded from API + new files queued for upload
    const [gallery, setGallery] = useState<ProjectImage[]>([])
    const [newGalleryFiles, setNewGalleryFiles] = useState<File[]>([])
    const [galleryPreviews, setGalleryPreviews] = useState<string[]>([])
    const galleryInputRef = useRef<HTMLInputElement>(null)
    const [dragActive, setDragActive] = useState(false)

    const [content, setContent] = useState<LocalizedContent>(() => emptyLocalizedContent())
    const [dirty, setDirty] = useState(false)
    const [error, setError] = useState("")

    useEffect(() => {
        if (isNew) return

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
                setDetailStyle(project.detail_style ?? "pso")
                setCurrentHeroUrl(project.image_url || "")
                setHeroPreview(project.image_url || "")
                setContent(project.content)
                setGallery(project.images ?? [])
            }
            setFetching(false)
        }

        void fetchProject()
        return () => { active = false }
    }, [id, isNew])

    // Warn before leaving with unsaved changes
    useEffect(() => {
        if (!dirty) return
        const handle = (e: BeforeUnloadEvent) => { e.preventDefault() }
        window.addEventListener("beforeunload", handle)
        return () => window.removeEventListener("beforeunload", handle)
    }, [dirty])

    // Revoke blob URLs on unmount
    useEffect(() => {
        return () => {
            if (heroPreview.startsWith("blob:")) URL.revokeObjectURL(heroPreview)
            galleryPreviews.forEach(url => { if (url.startsWith("blob:")) URL.revokeObjectURL(url) })
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const handleContentChange = (field: keyof LocalizedContent[LanguageCode], value: string) => {
        setDirty(true)
        if (isNew && activeLang === "en" && field === "title" && !slug) {
            setSlug(slugify(value))
        }
        setContent(prev => ({
            ...prev,
            [activeLang]: { ...prev[activeLang], [field]: value },
        }))
    }

    const handleHeroChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null
        setHeroFile(file)
        if (heroPreview.startsWith("blob:")) URL.revokeObjectURL(heroPreview)
        setHeroPreview(file ? URL.createObjectURL(file) : currentHeroUrl)
        setDirty(true)
    }

    const addGalleryFiles = (files: File[]) => {
        const images = files.filter(f => f.type.startsWith("image/"))
        if (images.length === 0) return
        const previews = images.map(f => URL.createObjectURL(f))
        setNewGalleryFiles(prev => [...prev, ...images])
        setGalleryPreviews(prev => [...prev, ...previews])
        setDirty(true)
    }

    const handleGalleryFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        addGalleryFiles(Array.from(e.target.files || []))
        // reset input so the same files can be selected again if needed
        e.target.value = ""
    }

    const handleGalleryDrop = (e: React.DragEvent) => {
        e.preventDefault()
        setDragActive(false)
        addGalleryFiles(Array.from(e.dataTransfer.files))
    }

    const removeNewGalleryFile = (index: number) => {
        URL.revokeObjectURL(galleryPreviews[index])
        setNewGalleryFiles(prev => prev.filter((_, i) => i !== index))
        setGalleryPreviews(prev => prev.filter((_, i) => i !== index))
    }

    const handleDeleteGalleryImage = async (imageId: string) => {
        if (!confirm("Delete this gallery image? This cannot be undone.")) return
        const success = await deleteProjectImage(id, imageId)
        if (success) {
            setGallery(prev => prev.filter(img => img.id !== imageId))
        } else {
            alert("Failed to delete image")
        }
    }

    const handleMoveGalleryImage = async (fromIdx: number, toIdx: number) => {
        if (toIdx < 0 || toIdx >= gallery.length) return
        const reordered = [...gallery]
        const [moved] = reordered.splice(fromIdx, 1)
        reordered.splice(toIdx, 0, moved)
        setGallery(reordered)
        await reorderProjectImages(id, reordered.map(img => img.id))
    }

    // Must stay in sync with the backend MaxBodySize for /api/admin routes.
    const MAX_UPLOAD_BYTES = 64 * 1024 * 1024

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")
        if (!slug || !content.en.title || !content.en.description) {
            setError("Slug, English title, and English description are required.")
            return
        }

        const totalBytes = (heroFile?.size ?? 0) + newGalleryFiles.reduce((sum, f) => sum + f.size, 0)
        if (totalBytes > MAX_UPLOAD_BYTES) {
            const totalMB = (totalBytes / (1024 * 1024)).toFixed(1)
            setError(`Selected images total ${totalMB} MB — the limit is 64 MB per save. Remove or compress some images, or add gallery images in a second save.`)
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
        formData.append("detail_style", detailStyle)
        if (heroFile) {
            formData.append("image_file", heroFile)
        }
        // Append queued gallery files — backend processes them under the "gallery" key
        newGalleryFiles.forEach(f => formData.append("gallery", f))

        LANGUAGES.forEach(lang => {
            const data = content[lang.code]
            formData.append(`title_${lang.code}`, data.title)
            formData.append(`description_${lang.code}`, data.description)
            formData.append(`details_${lang.code}`, data.details ?? "")
            formData.append(`problem_${lang.code}`, data.problem)
            formData.append(`solution_${lang.code}`, data.solution)
            formData.append(`outcome_${lang.code}`, data.outcome)
        })

        const result = isNew
            ? await createProject(formData)
            : await updateProject(id, formData)

        if (result.ok) {
            setDirty(false)
            router.push("/admin/projects")
            router.refresh()
        } else {
            setError(result.error ?? "Failed to save project")
            setLoading(false)
        }
    }

    if (fetching) {
        return <div className="p-8 text-muted-foreground">Loading…</div>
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
                {/* ── Core fields ── */}
                <Card>
                    <CardContent className="pt-6 space-y-4">
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            <div className="space-y-2">
                                <Label htmlFor="slug">Slug</Label>
                                <Input
                                    id="slug"
                                    value={slug}
                                    onChange={e => { setSlug(e.target.value); setDirty(true) }}
                                    placeholder="my-project"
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
                            <div className="space-y-2">
                                <Label htmlFor="detailStyle">Detail Style</Label>
                                <select
                                    id="detailStyle"
                                    value={detailStyle}
                                    onChange={e => { setDetailStyle(e.target.value as "pso" | "overview"); setDirty(true) }}
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                                >
                                    <option value="pso">PSO (Problem / Solution / Outcome)</option>
                                    <option value="overview">Overview (single paragraph)</option>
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

                        {/* ── Hero image ── */}
                        <div className="space-y-2">
                            <Label htmlFor="heroImage">Hero Image</Label>
                            <p className="text-xs text-muted-foreground">
                                Displayed as the main card image on the public site.
                            </p>
                            <Input
                                id="heroImage"
                                type="file"
                                accept="image/png,image/jpeg,image/webp,image/gif"
                                onChange={handleHeroChange}
                                className="cursor-pointer"
                            />
                            {heroPreview && (
                                <div className="space-y-1.5">
                                    <div className="relative aspect-video w-full max-w-sm overflow-hidden rounded-md border bg-zinc-950">
                                        <Image
                                            src={buildImageSrc(heroPreview)}
                                            alt="Hero preview"
                                            fill
                                            sizes="384px"
                                            className="object-contain"
                                            unoptimized
                                        />
                                        {heroFile && (
                                            <span className="absolute left-1.5 top-1.5 rounded bg-emerald-500/90 px-1.5 py-0.5 text-[10px] font-medium text-white">
                                                New
                                            </span>
                                        )}
                                    </div>
                                    {heroFile && (
                                        <p className="text-xs text-muted-foreground">
                                            {heroFile.name} · {formatBytes(heroFile.size)}
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* ── Gallery images ── */}
                        <div className="space-y-3">
                            <div>
                                <Label>Gallery Images</Label>
                                <p className="text-xs text-muted-foreground mt-0.5">
                                    Additional screenshots or visuals. Max 10 per upload.
                                </p>
                            </div>

                            {/* Existing gallery (edit mode) with reorder controls */}
                            {!isNew && gallery.length > 0 && (
                                <div className="flex gap-2 overflow-x-auto pb-1">
                                    {gallery.map((img, idx) => (
                                        <div
                                            key={img.id}
                                            className="group relative w-32 shrink-0 overflow-hidden rounded-md border bg-zinc-950"
                                        >
                                            <div className="relative aspect-video">
                                                <Image
                                                    src={buildImageSrc(img.image_url || img.thumbnail_url)}
                                                    alt={`Gallery image ${idx + 1}`}
                                                    fill
                                                    sizes="128px"
                                                    className="object-contain"
                                                    unoptimized
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => handleDeleteGalleryImage(img.id)}
                                                    className="absolute right-1 top-1 rounded-full bg-destructive p-1 opacity-0 shadow transition-opacity group-hover:opacity-100"
                                                    title="Delete image"
                                                >
                                                    <Trash2 className="h-3 w-3 text-white" />
                                                </button>
                                            </div>
                                            <div className="flex items-center justify-between px-1 py-0.5">
                                                <button
                                                    type="button"
                                                    onClick={() => handleMoveGalleryImage(idx, idx - 1)}
                                                    disabled={idx === 0}
                                                    className="rounded p-0.5 text-muted-foreground hover:text-foreground disabled:opacity-20"
                                                    title="Move left"
                                                >
                                                    <ChevronLeft className="h-3 w-3" />
                                                </button>
                                                <span className="text-[10px] text-muted-foreground">{idx + 1}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => handleMoveGalleryImage(idx, idx + 1)}
                                                    disabled={idx === gallery.length - 1}
                                                    className="rounded p-0.5 text-muted-foreground hover:text-foreground disabled:opacity-20"
                                                    title="Move right"
                                                >
                                                    <ChevronRight className="h-3 w-3" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* New files queued for upload */}
                            {galleryPreviews.length > 0 && (
                                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                                    {galleryPreviews.map((url, i) => (
                                        <div
                                            key={i}
                                            className="group relative aspect-video overflow-hidden rounded-md border bg-zinc-950"
                                        >
                                            <Image
                                                src={url}
                                                alt={`New image ${i + 1}`}
                                                fill
                                                sizes="200px"
                                                className="object-contain"
                                                unoptimized
                                            />
                                            <button
                                                type="button"
                                                onClick={() => removeNewGalleryFile(i)}
                                                className="absolute right-1 top-1 rounded-full bg-destructive p-1 opacity-0 shadow transition-opacity group-hover:opacity-100"
                                                title="Remove"
                                            >
                                                <X className="h-3 w-3 text-white" />
                                            </button>
                                            <span className="absolute bottom-1 left-1 rounded bg-emerald-500/90 px-1 text-[10px] font-medium text-white">
                                                New
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Drag-and-drop upload zone */}
                            <button
                                type="button"
                                onClick={() => galleryInputRef.current?.click()}
                                onDragOver={e => { e.preventDefault(); setDragActive(true) }}
                                onDragLeave={() => setDragActive(false)}
                                onDrop={handleGalleryDrop}
                                className={cn(
                                    "flex w-full flex-col items-center justify-center gap-1.5 rounded-md border-2 border-dashed px-4 py-6 text-center transition-colors",
                                    dragActive
                                        ? "border-accent bg-accent/10"
                                        : "border-border hover:border-accent/50 hover:bg-muted/40"
                                )}
                            >
                                <ImagePlus className="h-5 w-5 text-muted-foreground" />
                                <span className="text-sm font-medium">
                                    {dragActive ? "Drop images here" : "Drag images here or click to browse"}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                    PNG, JPG, WEBP or GIF · up to 10 per upload
                                </span>
                            </button>

                            {newGalleryFiles.length > 0 && (
                                <p className="text-xs text-muted-foreground">
                                    {newGalleryFiles.length} new image{newGalleryFiles.length === 1 ? "" : "s"} queued ·{" "}
                                    {formatBytes(newGalleryFiles.reduce((sum, f) => sum + f.size, 0))}
                                </p>
                            )}

                            <input
                                ref={galleryInputRef}
                                type="file"
                                multiple
                                accept="image/png,image/jpeg,image/webp,image/gif"
                                onChange={handleGalleryFilesChange}
                                className="hidden"
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* ── Localized content ── */}
                <Card>
                    <div className="border-b px-6 py-2 bg-muted/30 flex gap-2 overflow-x-auto">
                        {LANGUAGES.map(lang => (
                            <button
                                key={lang.code}
                                type="button"
                                onClick={() => setActiveLang(lang.code)}
                                className={`px-4 py-2 text-sm font-medium rounded-t-md transition-colors ${
                                    activeLang === lang.code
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
                                onChange={e => handleContentChange("title", e.target.value)}
                                placeholder="Project Title"
                                required={activeLang === "en"}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor={`description-${activeLang}`}>Description ({activeLang.toUpperCase()})</Label>
                            <Textarea
                                id={`description-${activeLang}`}
                                value={activeContent.description}
                                onChange={e => handleContentChange("description", e.target.value)}
                                placeholder="Short description..."
                                rows={3}
                                required={activeLang === "en"}
                            />
                        </div>

                        {detailStyle === "overview" && (
                            <div className="space-y-2">
                                <Label htmlFor={`details-${activeLang}`}>Overview ({activeLang.toUpperCase()})</Label>
                                <p className="text-xs text-muted-foreground">Single paragraph shown on the detail page instead of Problem / Solution / Outcome.</p>
                                <Textarea
                                    id={`details-${activeLang}`}
                                    value={activeContent.details ?? ""}
                                    onChange={e => handleContentChange("details", e.target.value)}
                                    placeholder="A concise overview of this project..."
                                    rows={5}
                                />
                            </div>
                        )}

                        <div className={`grid gap-4 md:grid-cols-3 ${detailStyle === "overview" ? "opacity-40 pointer-events-none select-none" : ""}`}>
                            <div className="space-y-2">
                                <Label htmlFor={`problem-${activeLang}`}>Problem ({activeLang.toUpperCase()})</Label>
                                <Textarea
                                    id={`problem-${activeLang}`}
                                    value={activeContent.problem}
                                    onChange={e => handleContentChange("problem", e.target.value)}
                                    rows={4}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor={`solution-${activeLang}`}>Solution ({activeLang.toUpperCase()})</Label>
                                <Textarea
                                    id={`solution-${activeLang}`}
                                    value={activeContent.solution}
                                    onChange={e => handleContentChange("solution", e.target.value)}
                                    rows={4}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor={`outcome-${activeLang}`}>Outcome ({activeLang.toUpperCase()})</Label>
                                <Textarea
                                    id={`outcome-${activeLang}`}
                                    value={activeContent.outcome}
                                    onChange={e => handleContentChange("outcome", e.target.value)}
                                    rows={4}
                                />
                            </div>
                        </div>

                        <div className="rounded-md border bg-muted/20 p-4">
                            <div className="mb-2 flex items-center justify-between gap-3">
                                <p className="text-sm font-medium">Live Preview</p>
                                <span className="rounded-full bg-secondary px-2 py-0.5 text-xs capitalize text-secondary-foreground">
                                    {status}
                                </span>
                            </div>
                            <h2 className="text-lg font-semibold">{activeContent.title || "Project title"}</h2>
                            <p className="mt-1 text-sm text-muted-foreground">
                                {activeContent.description || "Project description preview"}
                            </p>
                            <div className="mt-3 grid gap-2 text-sm md:grid-cols-3">
                                <p><strong>Problem:</strong> {activeContent.problem || "Not set"}</p>
                                <p><strong>Solution:</strong> {activeContent.solution || "Not set"}</p>
                                <p><strong>Outcome:</strong> {activeContent.outcome || "Not set"}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Sticky action bar: error + save always visible on this long form */}
                <div className="sticky bottom-0 z-10 -mx-4 space-y-3 border-t bg-background/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
                    {error && (
                        <p className="rounded-md bg-destructive/10 p-3 text-sm text-destructive" role="alert">{error}</p>
                    )}
                    <div className="flex items-center justify-end gap-4">
                        {dirty && !loading && (
                            <span className="mr-auto text-xs text-muted-foreground">Unsaved changes</span>
                        )}
                        <Button variant="outline" asChild>
                            <Link href="/admin/projects">Cancel</Link>
                        </Button>
                        <Button type="submit" disabled={loading} className="min-w-[120px]">
                            {loading ? "Saving…" : (
                                <>
                                    <Save className="mr-2 h-4 w-4" /> Save Project
                                </>
                            )}
                        </Button>
                    </div>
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

function formatBytes(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
