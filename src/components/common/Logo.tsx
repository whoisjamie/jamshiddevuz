"use client"

import { cn } from "@/lib/utils"

interface LogoProps {
    className?: string
    variant?: "text" | "mark"
}

export function Logo({ className, variant = "text" }: LogoProps) {
    if (variant === "mark") {
        return (
            <div className={cn("relative h-10 w-10 overflow-hidden", className)}>
                <span className="flex h-full w-full items-center justify-center rounded-xl bg-primary text-xl font-bold text-primary-foreground">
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
