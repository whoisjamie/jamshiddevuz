import type { Metadata } from "next"
import "@/app/globals.css"
// import { AdminSidebar } from "@/components/admin/AdminSidebar" // We'll use a client wrapper for logic

export const metadata: Metadata = {
    title: "Admin Dashboard | Jamshidbek",
    description: "Admin panel for portfolio management",
}

import AdminLayoutClient from "./layout-client"

export default function AdminRootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className="dark" suppressHydrationWarning>
            <body className="min-h-screen bg-background font-sans antialiased">
                <AdminLayoutClient>
                    {children}
                </AdminLayoutClient>
            </body>
        </html>
    )
}
