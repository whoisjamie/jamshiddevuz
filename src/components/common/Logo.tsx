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
            <div className={cn("relative h-8 w-8 overflow-hidden", className)}>
                <span className={cn(
                    "flex h-full w-full items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold transition-transform duration-700 ease-out",
                    mounted ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                )}>
                    J
                </span>
            </div>
        )
    }

    const text = "Jamshidbek"

    return (
        <div className={cn("flex cursor-pointer items-center text-xl font-bold tracking-tight", className)}>
            {text.split("").map((char, i) => (
                <span
                    key={i}
                    className={cn(
                        "inline-block transition-all duration-500 ease-out",
                        mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2",
                        // Add a subtle hover effect for fun
                        "hover:-translate-y-1 hover:text-accent"
                    )}
                    style={{ transitionDelay: `${i * 50}ms` }}
                >
                    {char}
                </span>
            ))}
        </div>
    )
}
