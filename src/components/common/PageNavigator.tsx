"use client"

import * as React from "react"
import { usePathname, useRouter } from "@/navigation"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const PAGES = [
    { path: "/", label: "Home" },
    { path: "/projects", label: "Projects" },
    { path: "/skills", label: "Skills" },
    { path: "/about", label: "Background" },
    { path: "/contact", label: "Contact" },
]

export function PageNavigator() {
    const pathname = usePathname()
    const router = useRouter()

    // Find current page index
    // Normalize pathname: ensure it matches the config format
    // usage of usePathname from next-intl usually returns pathname without locale
    // e.g. "/" or "/projects"
    const currentIndex = PAGES.findIndex(p => p.path === pathname)

    const prevPage = currentIndex > 0 ? PAGES[currentIndex - 1] : null
    const nextPage = currentIndex < PAGES.length - 1 ? PAGES[currentIndex + 1] : null

    React.useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Avoid interfering with inputs
            if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
                return
            }

            if (e.key === "ArrowLeft" && prevPage) {
                router.push(prevPage.path)
            } else if (e.key === "ArrowRight" && nextPage) {
                router.push(nextPage.path)
            }
        }

        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [prevPage, nextPage, router])

    return (
        <>
            {/* Left Arrow */}
            {prevPage && (
                <div className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 md:block">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-12 w-12 rounded-full border border-border/40 bg-background/50 backdrop-blur-sm transition-transform hover:scale-110 hover:bg-accent hover:text-accent-foreground"
                        onClick={() => router.push(prevPage.path)}
                        aria-label={`Go to ${prevPage.label}`}
                    >
                        <ChevronLeft className="h-8 w-8" />
                    </Button>
                </div>
            )}

            {/* Right Arrow */}
            {nextPage && (
                <div className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 md:block">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-12 w-12 rounded-full border border-border/40 bg-background/50 backdrop-blur-sm transition-transform hover:scale-110 hover:bg-accent hover:text-accent-foreground"
                        onClick={() => router.push(nextPage.path)}
                        aria-label={`Go to ${nextPage.label}`}
                    >
                        <ChevronRight className="h-8 w-8" />
                    </Button>
                </div>
            )}
        </>
    )
}
