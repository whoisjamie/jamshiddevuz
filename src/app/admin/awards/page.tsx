"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { FileText, Pencil, Plus, Trash2 } from "lucide-react"

import { AdminAward, deleteAward, getAwardsPage } from "@/lib/services/admin-service"
import { AdminPagination } from "@/components/admin/AdminPagination"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const LIMIT = 15

export default function AdminAwardsPage() {
    const [awards, setAwards] = useState<AdminAward[]>([])
    const [total, setTotal] = useState(0)
    const [page, setPage] = useState(1)
    const [loading, setLoading] = useState(true)
    const [query, setQuery] = useState("")

    const fetchPage = async (p: number) => {
        setLoading(true)
        const result = await getAwardsPage(p, LIMIT)
        setAwards(result.data)
        setTotal(result.total)
        setPage(p)
        setLoading(false)
    }

    useEffect(() => {
        let active = true
        getAwardsPage(1, LIMIT).then(result => {
            if (!active) return
            setAwards(result.data)
            setTotal(result.total)
            setLoading(false)
        })
        return () => { active = false }
    }, [])

    const visibleAwards = awards.filter(award => {
        const value = `${award.content.en.title} ${award.organization} ${award.year}`.toLowerCase()
        return value.includes(query.toLowerCase())
    })

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this award?")) return
        setLoading(true)
        const success = await deleteAward(id)
        if (success) {
            await fetchPage(page)
        } else {
            setLoading(false)
            alert("Failed to delete award")
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Awards</h1>
                    <p className="text-sm text-muted-foreground">Manage recognitions, education highlights, and community milestones.</p>
                </div>
                <Button asChild>
                    <Link href="/admin/awards/new">
                        <Plus className="mr-2 h-4 w-4" /> Add Award
                    </Link>
                </Button>
            </div>

            <Input
                value={query}
                onChange={event => setQuery(event.target.value)}
                placeholder="Filter by title, organization, or year"
                className="max-w-md"
            />

            <div className="rounded-md border bg-card">
                <Table className="min-w-[640px]">
                    <TableHeader>
                        <TableRow>
                            <TableHead>Title</TableHead>
                            <TableHead>Organization</TableHead>
                            <TableHead>Year</TableHead>
                            <TableHead>Certificate</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={6} className="h-24 text-center">
                                    Loading awards...
                                </TableCell>
                            </TableRow>
                        ) : visibleAwards.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="h-24 text-center">
                                    No awards found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            visibleAwards.map((award) => (
                                <TableRow key={award.id}>
                                    <TableCell className="font-medium">{award.content.en.title}</TableCell>
                                    <TableCell>{award.organization}</TableCell>
                                    <TableCell>{award.year}</TableCell>
                                    <TableCell>
                                        {award.certificate_url ? (
                                            <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                                                <FileText className="h-4 w-4" />
                                                {award.certificate_type || "file"}
                                            </span>
                                        ) : (
                                            <span className="text-sm text-muted-foreground">None</span>
                                        )}
                                    </TableCell>
                                    <TableCell><Badge variant="secondary" className="capitalize">{award.status}</Badge></TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" asChild>
                                                <Link href={`/admin/awards/${award.id}`}>
                                                    <Pencil className="h-4 w-4" />
                                                </Link>
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                                                onClick={() => void handleDelete(award.id)}
                                            >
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
