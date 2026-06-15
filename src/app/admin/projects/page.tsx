"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { AdminProject, getProjectsPage, deleteProject } from "@/lib/services/admin-service"
import { AdminPagination } from "@/components/admin/AdminPagination"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { ImageIcon, Plus, Pencil, Trash2, ExternalLink } from "lucide-react"

const LIMIT = 15
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"

function thumbSrc(project: AdminProject): string | null {
    const path = project.thumbnail_url || project.image_url
    if (!path) return null
    return path.startsWith("http") ? path : `${API_URL}${path}`
}

export default function AdminProjectsPage() {
    const [projects, setProjects] = useState<AdminProject[]>([])
    const [total, setTotal] = useState(0)
    const [page, setPage] = useState(1)
    const [loading, setLoading] = useState(true)
    const [query, setQuery] = useState("")
    const [error, setError] = useState("")

    const fetchPage = async (p: number) => {
        setLoading(true)
        const result = await getProjectsPage(p, LIMIT)
        setProjects(result.data)
        setTotal(result.total)
        setPage(p)
        setLoading(false)
    }

    useEffect(() => {
        let active = true
        getProjectsPage(1, LIMIT).then(result => {
            if (!active) return
            setProjects(result.data)
            setTotal(result.total)
            setLoading(false)
        })
        return () => { active = false }
    }, [])

    const visibleProjects = projects.filter(project => {
        const value = `${project.content.en.title} ${project.slug} ${project.technologies.join(" ")}`.toLowerCase()
        return value.includes(query.toLowerCase())
    })

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this project?")) return
        setError("")
        setLoading(true)
        const success = await deleteProject(id)
        if (success) {
            await fetchPage(page)
        } else {
            setLoading(false)
            setError("Failed to delete project. Please try again.")
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Projects</h1>
                    <p className="text-sm text-muted-foreground">Create, localize, and publish portfolio project entries.</p>
                </div>
                <Button asChild>
                    <Link href="/admin/projects/new">
                        <Plus className="mr-2 h-4 w-4" /> Add Project
                    </Link>
                </Button>
            </div>

            <Input
                value={query}
                onChange={event => setQuery(event.target.value)}
                placeholder="Filter by title, slug, or technology"
                className="max-w-md"
            />

            {error && (
                <p className="rounded-md bg-destructive/10 p-3 text-sm text-destructive" role="alert">
                    {error}
                </p>
            )}

            <div className="rounded-md border bg-card">
                <Table className="min-w-[760px]">
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[64px]"></TableHead>
                            <TableHead>Title</TableHead>
                            <TableHead>Slug</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="hidden md:table-cell">Technologies</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={6} className="h-24 text-center">
                                    Loading projects...
                                </TableCell>
                            </TableRow>
                        ) : visibleProjects.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="h-24 text-center">
                                    No projects found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            visibleProjects.map((project) => (
                                <TableRow key={project.id}>
                                    <TableCell>
                                        <div className="relative h-10 w-14 overflow-hidden rounded border bg-muted">
                                            {thumbSrc(project) ? (
                                                <Image
                                                    src={thumbSrc(project)!}
                                                    alt=""
                                                    fill
                                                    sizes="56px"
                                                    className="object-cover"
                                                    unoptimized
                                                />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center">
                                                    <ImageIcon className="h-4 w-4 text-muted-foreground/40" />
                                                </div>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-medium">{project.content.en.title}</TableCell>
                                    <TableCell>{project.slug}</TableCell>
                                    <TableCell><Badge variant="secondary" className="capitalize">{project.status}</Badge></TableCell>
                                    <TableCell className="hidden md:table-cell">
                                        <div className="flex gap-1 flex-wrap">
                                            {project.technologies?.slice(0, 3).map((tech: string) => (
                                                <span key={tech} className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold border-transparent bg-secondary text-secondary-foreground">
                                                    {tech}
                                                </span>
                                            ))}
                                            {project.technologies?.length > 3 && (
                                                <span className="text-xs text-muted-foreground self-center">+{project.technologies.length - 3}</span>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            {project.live_url && (
                                                <Button variant="ghost" size="icon" asChild>
                                                    <Link href={project.live_url} target="_blank">
                                                        <ExternalLink className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                            )}
                                            <Button variant="ghost" size="icon" asChild>
                                                <Link href={`/admin/projects/${project.id}`}>
                                                    <Pencil className="h-4 w-4" />
                                                </Link>
                                            </Button>
                                            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => handleDelete(project.id)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>

            <AdminPagination
                page={page}
                total={total}
                limit={LIMIT}
                onPageChange={fetchPage}
            />
        </div>
    )
}
