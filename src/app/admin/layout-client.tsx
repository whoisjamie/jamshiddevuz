"use client"

import { usePathname } from "next/navigation"
import { AdminSidebar } from "@/components/admin/AdminSidebar"

export default function AdminLayoutClient({
    children,
}: {
    children: React.ReactNode
}) {
    const pathname = usePathname()
    const isLoginPage = pathname === "/admin/login"

    if (isLoginPage) {
        return <div className="min-h-screen bg-background">{children}</div>
    }

    return (
        <div className="flex min-h-screen bg-background">
            <AdminSidebar />
            <main className="flex-1 overflow-y-auto bg-muted/20 p-8">
                {children}
            </main>
        </div>
    )
}
