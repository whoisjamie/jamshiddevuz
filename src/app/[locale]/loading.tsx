import { Container } from '@/components/common/Container'

// Shown while a locale route's server components stream in.
export default function Loading() {
    return (
        <Container className="py-16">
            <div className="animate-pulse space-y-8">
                <div className="space-y-3">
                    <div className="h-9 w-2/3 rounded-md bg-muted" />
                    <div className="h-5 w-1/2 rounded-md bg-muted/70" />
                </div>
                <div className="grid gap-6 lg:grid-cols-2">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="space-y-3 rounded-xl border border-border/40 p-5">
                            <div className="h-40 w-full rounded-lg bg-muted" />
                            <div className="h-5 w-1/2 rounded-md bg-muted" />
                            <div className="h-4 w-full rounded-md bg-muted/70" />
                            <div className="h-4 w-3/4 rounded-md bg-muted/70" />
                        </div>
                    ))}
                </div>
            </div>
        </Container>
    )
}
