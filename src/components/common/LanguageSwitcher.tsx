"use client"

import { useLocale } from "next-intl"
import { usePathname, useRouter } from "@/navigation"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function LanguageSwitcher() {
    const locale = useLocale()
    const router = useRouter()
    const pathname = usePathname()

    const switchLocale = (newLocale: string) => {
        router.replace(pathname, { locale: newLocale })
    }

    return (
        <div className="flex items-center gap-1 rounded-md border border-border/40 bg-background/50 p-1">
            {['en', 'uz', 'ru'].map((l) => (
                <Button
                    key={l}
                    variant="ghost"
                    size="sm"
                    onClick={() => switchLocale(l)}
                    className={cn(
                        "h-7 px-2 text-xs font-medium uppercase transition-all hover:bg-accent/20",
                        locale === l ? "bg-accent/20 text-accent" : "text-muted-foreground"
                    )}
                >
                    {l}
                </Button>
            ))}
        </div>
    )
}
