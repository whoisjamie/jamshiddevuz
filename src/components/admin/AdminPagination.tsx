"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface AdminPaginationProps {
    page: number
    total: number
    limit: number
    onPageChange: (page: number) => void
}

export function AdminPagination({ page, total, limit, onPageChange }: AdminPaginationProps) {
    const totalPages = Math.ceil(total / limit)
    if (totalPages <= 1) return null

    const from = (page - 1) * limit + 1
    const to = Math.min(page * limit, total)

    return (
        <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{from}–{to} of {total}</span>
            <div className="flex gap-2">
                <Button
                    variant="outline"
                    size="icon"
                    onClick={() => onPageChange(page - 1)}
                    disabled={page <= 1}
                >
                    <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="flex h-9 items-center px-3 text-sm">
                    {page} / {totalPages}
                </span>
                <Button
                    variant="outline"
                    size="icon"
                    onClick={() => onPageChange(page + 1)}
                    disabled={page >= totalPages}
                >
                    <ChevronRight className="h-4 w-4" />
                </Button>
            </div>
        </div>
    )
}
