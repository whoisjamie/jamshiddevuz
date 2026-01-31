"use client"

import * as React from "react"
// Use standard next/link for internal anchor hashes or use navigation.ts Link?
// next-intl Link handles locale prefix, but hashes might be tricky.
// If we use standard Link with href="#profile", it stays on current page?
// Yes, anchor links work fine with standard Link if it's just hash.
// BUT, if we use next/link, it shouldn't be prefixed with locale if it's just hash?
// Actually Next.js Link href="#foo" works.
// Let's use standard next/link for hashes as they are client-side only anchors.
import Link from "next/link"
import { Menu } from "lucide-react"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { Logo } from "@/components/common/Logo"
import { NavLink } from "@/components/common/NavLink"
import { Container } from "@/components/common/Container"
import { LanguageSwitcher } from "./LanguageSwitcher"

export function SiteHeader() {
    const [open, setOpen] = React.useState(false)
    const t = useTranslations('Navigation')

    const navItems = [
        { href: "#profile", label: t('profile') },
        { href: "#projects", label: t('projects') },
        { href: "#skills", label: t('skills') },
        { href: "#awards", label: t('awards') },
        { href: "#background", label: t('background') },
        { href: "#contact", label: t('contact') },
    ]

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <Container className="flex h-16 items-center justify-between">
                <Link href="/" className="mr-8 flex items-center space-x-2">
                    <Logo />
                </Link>
                <nav className="hidden md:flex md:items-center md:gap-6">
                    {navItems.map((item) => (
                        <NavLink key={item.href} href={item.href}>
                            {item.label}
                        </NavLink>
                    ))}
                    <div className="ml-4">
                        <LanguageSwitcher />
                    </div>
                </nav>
                <div className="flex items-center gap-4 md:hidden">
                    <LanguageSwitcher />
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
                                    <NavLink
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setOpen(false)}
                                        className="block py-2 text-lg"
                                    >
                                        {item.label}
                                    </NavLink>
                                ))}
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </Container>
        </header>
    )
}
