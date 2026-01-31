import { cn } from "@/lib/utils"
import { Container } from "@/components/common/Container"

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    title?: string
    subtitle?: string
    children: React.ReactNode
}

export function Section({
    title,
    subtitle,
    children,
    className,
    id,
    ...props
}: SectionProps) {
    return (
        <section
            id={id}
            className={cn("scroll-m-20 py-16 md:py-24", className)}
            {...props}
        >
            <Container>
                {(title || subtitle) && (
                    <div className="mb-12 flex flex-col items-center text-center">
                        {title && (
                            <div className="relative mb-4">
                                <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                                    {title}
                                </h2>
                                <div className="absolute -bottom-2 left-1/2 h-1 w-12 -translate-x-1/2 rounded-full bg-ring" />
                            </div>
                        )}
                        {subtitle && (
                            <p className="max-w-[700px] text-muted-foreground md:text-lg">
                                {subtitle}
                            </p>
                        )}
                    </div>
                )}
                {children}
            </Container>
        </section>
    )
}
