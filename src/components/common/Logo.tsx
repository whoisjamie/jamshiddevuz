"use client"

import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"

interface LogoProps {
    className?: string
    variant?: "text" | "mark"
}

export function Logo({ className, variant = "text" }: LogoProps) {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (variant === "mark") {
        return (
            <div className={cn("relative h-10 w-10 overflow-hidden", className)}>
                <span className={cn(
                    "flex h-full w-full items-center justify-center rounded-xl bg-primary text-xl text-primary-foreground font-bold transition-all duration-700 ease-out",
                    mounted ? "translate-y-0 opacity-100 rotate-0" : "translate-y-full opacity-0 -rotate-12"
                )}>
                    J
                </span>
            </div>
        )
    }

    const text = "Jamshidbek"

    return (
        <div className={cn("flex cursor-pointer items-center text-2xl md:text-3xl font-bold tracking-tight", className)}>
            {text.split("").map((char, i) => (
                <span
                    key={i}
                    className={cn(
                        "inline-block transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]",
                        mounted ? "opacity-100 translate-y-0 blur-0 scale-100" : "opacity-0 translate-y-8 blur-md scale-150",
                        // Hover effect: slight bounce/glow
                        "hover:-translate-y-2 hover:scale-110 hover:text-accent transition-transform duration-300"
                    )}
                    style={{ transitionDelay: `${i * 35}ms` }}
                >
                    {char}
                </span>
            ))}
        </div>
    )
}
