export default function SiteLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen flex-col">
            <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-14 max-w-screen-2xl items-center">
                    {/* Header placeholder will go here */}
                    <div className="mr-4 hidden md:flex">
                        <span className="font-bold">Jamshidbek</span>
                    </div>
                </div>
            </header>
            <main className="flex-1">
                {children}
            </main>
            <footer className="py-6 md:px-8 md:py-0">
                {/* Footer placeholder */}
                <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
                    <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                        Built with Next.js & shadcn/ui
                    </p>
                </div>
            </footer>
        </div>
    )
}
