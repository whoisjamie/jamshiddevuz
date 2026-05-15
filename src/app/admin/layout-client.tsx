"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { AdminSidebar } from "@/components/admin/AdminSidebar"
import { checkAuth } from "@/lib/services/admin-service"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"

export default function AdminLayoutClient({
    children,
}: {
    children: React.ReactNode
}) {
    const pathname = usePathname()
    const router = useRouter()
    const isLoginPage = pathname === "/admin/login"
    const [authorized, setAuthorized] = useState(isLoginPage)
    const [mobileOpen, setMobileOpen] = useState(false)

    useEffect(() => {
        if (isLoginPage) {
            return
        }

        let active = true
        const verify = async () => {
            const ok = await checkAuth()
            if (!active) return
            if (!ok) {
                router.replace("/admin/login")
                return
            }
            setAuthorized(true)
        }

        verify()
        return () => {
            active = false
        }
    }, [isLoginPage, router])

    if (isLoginPage) {
        return <div className="min-h-screen bg-background">{children}</div>
    }

    if (!authorized) {
        return <div className="min-h-screen bg-background" />
    }

    return (
        <div className="min-h-screen bg-background lg:flex">
            <div className="hidden lg:block">
                <AdminSidebar />
            </div>

            <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b bg-card/95 px-4 backdrop-blur lg:hidden">
                <div>
                    <p className="text-sm font-semibold">Portfolio Admin</p>
                    <p className="text-xs text-muted-foreground">Manage content</p>
                </div>
                <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                    <SheetTrigger asChild>
                        <Button variant="outline" size="icon" aria-label="Open admin navigation">
                            <Menu className="h-4 w-4" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-72 p-0">
                        <SheetTitle className="sr-only">Admin Navigation</SheetTitle>
                        <AdminSidebar className="min-h-full border-r-0" onNavigate={() => setMobileOpen(false)} />
                    </SheetContent>
                </Sheet>
            </header>

            <main className="min-w-0 flex-1 overflow-y-auto bg-muted/20 p-4 sm:p-6 lg:p-8">
                {children}
            </main>
        </div>
    )
}
