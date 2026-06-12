"use client"

import { use, useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, FileText, ImageIcon, Save, Trash2, Upload } from "lucide-react"

import { ContentStatus, createAward, getAward, updateAward } from "@/lib/services/admin-service"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { LocalizedContent, emptyLocalizedContent } from "@/types/project"

const LANGUAGES = [
    { code: 'en', label: 'English' },
    { code: 'uz', label: 'Uzbek' },
    { code: 'ru', label: 'Russian' },
] as const

type LanguageCode = (typeof LANGUAGES)[number]['code']

export default function AwardFormPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter()
    const { id } = use(params)
    const isNew = id === 'new'

    const [loading, setLoading] = useState(false)
    const [fetching, setFetching] = useState(!isNew)
    const [activeLang, setActiveLang] = useState<LanguageCode>('en')
    const [year, setYear] = useState("")
    const [organization, setOrganization] = useState("")
    const [iconName, setIconName] = useState("trophy")
    const [status, setStatus] = useState<ContentStatus>("draft")
    const [content, setContent] = useState<LocalizedContent>(() => emptyLocalizedContent())
    const [certificateUrl, setCertificateUrl] = useState("")
    const [certificateType, setCertificateType] = useState("")
    const [certificateName, setCertificateName] = useState("")
    const [certificateFile, setCertificateFile] = useState<File | null>(null)
    const [removeCertificate, setRemoveCertificate] = useState(false)
    const [dirty, setDirty] = useState(false)
    const [error, setError] = useState("")

    useEffect(() => {
        if (isNew) {
            return
        }

        let active = true
        const fetchAward = async () => {
            const award = await getAward(id)
            if (!active) return

            if (award) {
                setYear(award.year)
                setOrganization(award.organization)
                setIconName(award.icon_name || "trophy")
                setStatus(award.status)
                setContent(award.content)
                setCertificateUrl(award.certificate_url || "")
                setCertificateType(award.certificate_type || "")
                setCertificateName(award.certificate_name || "")
            }
            setFetching(false)
        }

        void fetchAward()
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

    const handleContentChange = (field: keyof LocalizedContent[LanguageCode], value: string) => {
        setDirty(true)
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
        if (!year || !organization || !content.en.title || !content.en.description) {
            setError("Year, organization, English title, and English description are required.")
            return
        }
        setLoading(true)

        const payload = {
            year,
            organization,
            icon_name: iconName,
            status,
            content,
            certificateFile,
            removeCertificate,
        }

        const result = isNew
            ? await createAward(payload)
            : await updateAward(id, payload)

        if (result.ok) {
            setDirty(false)
            router.push("/admin/awards")
            router.refresh()
        } else {
            setError(result.error ?? "Failed to save award")
            setLoading(false)
        }
    }

    const handleCertificateFile = (file: File | null) => {
        setCertificateFile(file)
        if (file) {
            setRemoveCertificate(false)
        }
        setDirty(true)
    }

    const handleRemoveCertificate = () => {
        setCertificateFile(null)
        setCertificateUrl("")
        setCertificateType("")
        setCertificateName("")
        setRemoveCertificate(true)
        setDirty(true)
    }

    if (fetching) {
        return <div>Loading...</div>
    }

    const activeContent = content[activeLang]

    return (
        <div className="mx-auto max-w-4xl space-y-6 pb-10">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/admin/awards">
                        <ArrowLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <h1 className="text-2xl font-bold">{isNew ? "Create Award" : "Edit Award"}</h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                <Card>
                    <CardContent className="space-y-4 pt-6">
                        <div className="grid gap-4 sm:grid-cols-4">
                            <div className="space-y-2">
                                <Label htmlFor="year">Year</Label>
                                <Input id="year" value={year} onChange={e => { setYear(e.target.value); setDirty(true) }} required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="organization">Organization</Label>
                                <Input id="organization" value={organization} onChange={e => { setOrganization(e.target.value); setDirty(true) }} required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="iconName">Icon</Label>
                                <select
                                    id="iconName"
                                    value={iconName}
                                    onChange={e => { setIconName(e.target.value); setDirty(true) }}
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                                >
                                    <option value="trophy">Trophy</option>
                                    <option value="graduation">Graduation</option>
                                    <option value="lightbulb">Lightbulb</option>
                                    <option value="megaphone">Megaphone</option>
                                    <option value="git">Git</option>
                                    <option value="users">Users</option>
                                </select>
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
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="space-y-4 pt-6">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                                <Label htmlFor="certificate">Certificate file</Label>
                                <p className="mt-1 text-sm text-muted-foreground">Upload a PDF or image certificate for this award.</p>
                            </div>
                            {(certificateUrl || certificateFile) && (
                                <Button type="button" variant="outline" className="text-destructive hover:text-destructive" onClick={handleRemoveCertificate}>
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Remove
                                </Button>
                            )}
                        </div>
                        <div className="flex flex-col gap-3 rounded-md border border-dashed p-4 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-muted">
                                    {certificateType === "image" || certificateFile?.type.startsWith("image/")
                                        ? <ImageIcon className="h-5 w-5 text-muted-foreground" />
                                        : <FileText className="h-5 w-5 text-muted-foreground" />}
                                </div>
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-medium">
                                        {certificateFile?.name || certificateName || "No certificate attached"}
                                    </p>
                                    {certificateUrl && !certificateFile && (
                                        <a
                                            href={`${process.env.NEXT_PUBLIC_API_URL || ""}${certificateUrl}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-sm text-accent hover:underline"
                                        >
                                            View current file
                                        </a>
                                    )}
                                </div>
                            </div>
                            <Button type="button" variant="outline" asChild>
                                <label htmlFor="certificate" className="cursor-pointer">
                                    <Upload className="mr-2 h-4 w-4" />
                                    Choose File
                                </label>
                            </Button>
                            <Input
                                id="certificate"
                                type="file"
                                accept="application/pdf,image/jpeg,image/png,image/webp,image/gif"
                                className="hidden"
                                onChange={e => handleCertificateFile(e.target.files?.[0] ?? null)}
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <div className="flex gap-2 overflow-x-auto border-b bg-muted/30 px-6 py-2">
                        {LANGUAGES.map(lang => (
                            <button
                                key={lang.code}
                                type="button"
                                onClick={() => setActiveLang(lang.code)}
                                className={`rounded-t-md px-4 py-2 text-sm font-medium transition-colors ${activeLang === lang.code
                                    ? "translate-y-[1px] border-x border-t border-b-transparent bg-background text-primary"
                                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                                    }`}
                            >
                                {lang.label}
                            </button>
                        ))}
                    </div>

                    <CardContent className="space-y-4 pt-6">
                        <div className="space-y-2">
                            <Label htmlFor={`title-${activeLang}`}>Title ({activeLang.toUpperCase()})</Label>
                            <Input
                                id={`title-${activeLang}`}
                                value={activeContent.title}
                                onChange={e => handleContentChange('title', e.target.value)}
                                required={activeLang === 'en'}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor={`description-${activeLang}`}>Description ({activeLang.toUpperCase()})</Label>
                            <Textarea
                                id={`description-${activeLang}`}
                                value={activeContent.description}
                                onChange={e => handleContentChange('description', e.target.value)}
                                rows={5}
                                required={activeLang === 'en'}
                            />
                        </div>
                        <div className="rounded-md border bg-muted/20 p-4">
                            <div className="mb-2 flex items-center justify-between gap-3">
                                <p className="text-sm font-medium">Live Preview</p>
                                <span className="rounded-full bg-secondary px-2 py-0.5 text-xs capitalize text-secondary-foreground">{status}</span>
                            </div>
                            <h2 className="text-lg font-semibold">{activeContent.title || "Award title"}</h2>
                            <p className="text-sm text-accent">{organization || "Organization"} · {year || "Year"}</p>
                            <p className="mt-2 text-sm text-muted-foreground">{activeContent.description || "Award description preview"}</p>
                        </div>
                    </CardContent>
                </Card>

                {error && <p className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}

                <div className="flex justify-end gap-4">
                    <Button variant="outline" asChild>
                        <Link href="/admin/awards">Cancel</Link>
                    </Button>
                    <Button type="submit" disabled={loading} className="min-w-[120px]">
                        {loading ? "Saving..." : (
                            <>
                                <Save className="mr-2 h-4 w-4" /> Save Award
                            </>
                        )}
                    </Button>
                </div>
            </form>
        </div>
    )
}
