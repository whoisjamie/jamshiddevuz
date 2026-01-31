import { cn } from "@/lib/utils"

interface LogoProps {
    className?: string
    variant?: "text" | "mark"
}

export function Logo({ className, variant = "text" }: LogoProps) {
    if (variant === "mark") {
        return (
            <div className={cn("flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold", className)}>
                J
            </div>
        )
    }

    return (
        <div className={cn("text-xl font-bold tracking-tight", className)}>
            Jamshid<span className="text-ring">dev</span>uz
        </div>
    )
}
