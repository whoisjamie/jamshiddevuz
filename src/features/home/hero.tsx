import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export function Hero() {
    return (
        <section className="container flex min-h-[calc(100vh-3.5rem)] max-w-screen-2xl flex-col items-center justify-center space-y-8 py-24 text-center md:py-32">
            <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                    Hi, I&apos;m <span className="text-primary">Jamshidbek</span>
                </h1>
                <p className="mx-auto max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
                    Senior Frontend Engineer building scalable web applications with Next.js, TypeScript, and modern UI libraries.
                </p>
            </div>
            <div className="flex gap-4">
                <Button size="lg">View Projects</Button>
                <Button variant="outline" size="lg">
                    Contact Me
                </Button>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
                <Badge variant="secondary" className="text-sm">Next.js 14</Badge>
                <Badge variant="secondary" className="text-sm">TypeScript</Badge>
                <Badge variant="secondary" className="text-sm">React Server Comp.</Badge>
            </div>
        </section>
    )
}
