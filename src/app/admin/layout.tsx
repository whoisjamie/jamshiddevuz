import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "@/app/globals.css"
import { cn } from "@/lib/utils"
// import { AdminSidebar } from "@/components/admin/AdminSidebar" // We'll use a client wrapper for logic

const inter = Inter({ subsets: ["latin"] })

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
            <body className={cn(inter.className, "min-h-screen bg-background font-sans antialiased")}>
                <AdminLayoutClient>
                    {children}
                </AdminLayoutClient>
            </body>
        </html>
    )
}
