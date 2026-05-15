"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Pencil, Plus, Trash2 } from "lucide-react"

import { AdminAward, deleteAward, getAllAwards } from "@/lib/services/admin-service"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function AdminAwardsPage() {
    const [awards, setAwards] = useState<AdminAward[]>([])
    const [loading, setLoading] = useState(true)
    const [query, setQuery] = useState("")

    const fetchAwards = async () => {
        const data = await getAllAwards()
        setAwards(data)
        setLoading(false)
    }

    const visibleAwards = awards.filter(award => {
        const value = `${award.content.en.title} ${award.organization} ${award.year}`.toLowerCase()
        return value.includes(query.toLowerCase())
    })

    useEffect(() => {
        let active = true
        getAllAwards().then(data => {
            if (!active) return
            setAwards(data)
            setLoading(false)
        })
        return () => {
            active = false
        }
    }, [])

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this award?")) return

        setLoading(true)
        const success = await deleteAward(id)
        if (success) {
            await fetchAwards()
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
                placeholder="Search by title, organization, or year"
                className="max-w-md"
            />

            <div className="rounded-md border bg-card">
                <Table className="min-w-[640px]">
                    <TableHeader>
                        <TableRow>
                            <TableHead>Title</TableHead>
                            <TableHead>Organization</TableHead>
                            <TableHead>Year</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={5} className="h-24 text-center">
                                    Loading awards...
                                </TableCell>
                            </TableRow>
                        ) : visibleAwards.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="h-24 text-center">
                                    No awards found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            visibleAwards.map((award) => (
                                <TableRow key={award.id}>
                                    <TableCell className="font-medium">{award.content.en.title}</TableCell>
                                    <TableCell>{award.organization}</TableCell>
                                    <TableCell>{award.year}</TableCell>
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
        </div>
    )
}
