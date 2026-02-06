"use client"

import * as React from "react"
import { Link, usePathname } from "@/navigation"
import { Menu } from "lucide-react"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { Logo } from "@/components/common/Logo"
import { Container } from "@/components/common/Container"
import { LanguageSwitcher } from "./LanguageSwitcher"
import { cn } from "@/lib/utils"

export function SiteHeader() {
    const [mounted, setMounted] = React.useState(false)
    const [open, setOpen] = React.useState(false)
    const t = useTranslations('Navigation')
    const pathname = usePathname()

    const navItems = [
        { href: "/projects", label: t('projects') },
        { href: "/skills", label: t('skills') },
        { href: "/about", label: t('background') },
        { href: "/blog", label: t('blog') },
        { href: "/contact", label: t('contact') },
    ]

    React.useEffect(() => {
        setMounted(true)
    }, [])

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <Container className="flex h-16 items-center justify-between">
                <Link href="/" className="mr-8 flex items-center space-x-2">
                    <Logo />
                </Link>
                <nav className="hidden md:flex md:items-center md:gap-6">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-foreground/80",
                                pathname === item.href ? "text-foreground" : "text-foreground/60"
                            )}
                        >
                            {item.label}
                        </Link>
                    ))}
                    <div className="ml-4">
                        <LanguageSwitcher />
                    </div>
                </nav>
                <div className="flex items-center gap-4 md:hidden">
                    <LanguageSwitcher />
                    {mounted && (
                        <Sheet open={open} onOpenChange={setOpen}>
                            <SheetTrigger asChild>
                                <Button
                                    variant="ghost"
                                    className="px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                                >
                                    <Menu className="h-6 w-6" />
                                    <span className="sr-only">Toggle Menu</span>
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="pr-0">
                                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                                <div className="flex flex-col space-y-4 px-7">
                                    <Link href="/" onClick={() => setOpen(false)} className="mb-4 flex items-center space-x-2">
                                        <Logo />
                                    </Link>
                                    {navItems.map((item) => (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={() => setOpen(false)}
                                            className={cn(
                                                "block py-2 text-lg transition-colors hover:text-foreground/80",
                                                pathname === item.href ? "text-foreground" : "text-foreground/60"
                                            )}
                                        >
                                            {item.label}
                                        </Link>
                                    ))}
                                </div>
                            </SheetContent>
                        </Sheet>
                    )}
                    {!mounted && (
                        <Button
                            variant="ghost"
                            className="px-0 text-base"
                        >
                            <Menu className="h-6 w-6" />
                        </Button>
                    )}
                </div>
            </Container>
        </header>
    )
}
