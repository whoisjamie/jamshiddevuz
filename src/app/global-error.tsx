'use client'

import { useEffect } from 'react'

// Last-resort boundary for errors thrown in the root layout itself.
// It must render its own <html>/<body> and cannot rely on the intl
// provider, so the copy is intentionally plain English.
export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    useEffect(() => {
        console.error('Global error:', error)
    }, [error])

    return (
        <html lang="en" className="dark">
            <body className="min-h-screen bg-background font-sans antialiased">
                <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center">
                    <div className="space-y-2">
                        <h1 className="text-2xl font-semibold text-foreground">Something went wrong</h1>
                        <p className="max-w-md text-muted-foreground">
                            An unexpected error occurred. Please try again.
                        </p>
                    </div>
                    <button
                        onClick={reset}
                        className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                    >
                        Try again
                    </button>
                </div>
            </body>
        </html>
    )
}
