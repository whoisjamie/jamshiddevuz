"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, FolderKanban, LogOut, ExternalLink, Trophy, Home, Wrench } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { logout } from "@/lib/services/admin-service"
import { useRouter } from "next/navigation"

interface AdminSidebarProps {
    className?: string
    onNavigate?: () => void
}

const navItems = [
    {
        href: "/admin/dashboard",
        label: "Dashboard",
        icon: LayoutDashboard
    },
    {
        href: "/admin/projects",
        label: "Projects",
        icon: FolderKanban
    },
    {
        href: "/admin/awards",
        label: "Awards",
        icon: Trophy
    },
    {
        href: "/admin/skills",
        label: "Skills",
        icon: Wrench
    }
]

export function AdminSidebar({ className, onNavigate }: AdminSidebarProps) {
    const pathname = usePathname()
    const router = useRouter()

    const handleLogout = async () => {
        await logout()
        onNavigate?.()
        router.push("/admin/login")
    }

    return (
        <aside className={cn("flex h-full min-h-screen w-64 flex-col border-r bg-card", className)}>
            <div className="flex h-16 items-center border-b px-6">
                <Link href="/admin/dashboard" className="flex min-w-0 flex-col" onClick={onNavigate}>
                    <span className="truncate text-lg font-bold">Portfolio Admin</span>
                    <span className="text-xs text-muted-foreground">Content management</span>
                </Link>
            </div>

            <div className="flex-1 space-y-1 p-4">
                <Link
                    href="/"
                    target="_blank"
                    className="mb-4 flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    onClick={onNavigate}
                >
                    <Home className="h-4 w-4" />
                    View Website
                    <ExternalLink className="ml-auto h-3.5 w-3.5" />
                </Link>
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={onNavigate}
                        className={cn(
                            "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                            pathname.startsWith(item.href)
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                    >
                        <item.icon className="h-4 w-4" />
                        {item.label}
                    </Link>
                ))}
            </div>

            <div className="border-t p-4">
                <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 text-red-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/20"
                    onClick={handleLogout}
                >
                    <LogOut className="h-4 w-4" />
                    Logout
                </Button>
            </div>
        </aside>
    )
}
