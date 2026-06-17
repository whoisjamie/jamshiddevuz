"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { Code2, ChevronLeft, ChevronRight, X, Expand } from "lucide-react"
import { cn } from "@/lib/utils"
import { ProjectGalleryImage } from "@/types/project"

interface Slide {
    full: string
    thumb: string
}

interface ProjectImageViewerProps {
    heroUrl?: string
    heroAlt: string
    gallery?: ProjectGalleryImage[]
    index: number
    /** "card" = compact (project list), "detail" = large with lightbox. */
    variant?: "card" | "detail"
}

export function ProjectImageViewer({
    heroUrl,
    heroAlt,
    gallery = [],
    index,
    variant = "card",
}: ProjectImageViewerProps) {
    // Build a single source of truth so thumbnail i always maps to full image i.
    const slides: Slide[] = []
    if (heroUrl) slides.push({ full: heroUrl, thumb: heroUrl })
    gallery.forEach(img => {
        if (img.imageUrl && !slides.some(s => s.full === img.imageUrl)) {
            slides.push({ full: img.imageUrl, thumb: img.thumbnailUrl ?? img.imageUrl })
        }
    })

    const [activeIdx, setActiveIdx] = useState(0)
    const [lightboxOpen, setLightboxOpen] = useState(false)
    const isDetail = variant === "detail"
    const count = slides.length

    const goTo = useCallback((i: number) => {
        setActiveIdx(((i % count) + count) % count)
    }, [count])
    const next = useCallback(() => goTo(activeIdx + 1), [goTo, activeIdx])
    const prev = useCallback(() => goTo(activeIdx - 1), [goTo, activeIdx])

    // Keyboard navigation: always when lightbox is open, plus arrow keys on detail.
    useEffect(() => {
        if (!lightboxOpen && !isDetail) return
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight") next()
            else if (e.key === "ArrowLeft") prev()
            else if (e.key === "Escape") setLightboxOpen(false)
        }
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [lightboxOpen, isDetail, next, prev])

    // Lock body scroll while the lightbox is open.
    useEffect(() => {
        if (!lightboxOpen) return
        const original = document.body.style.overflow
        document.body.style.overflow = "hidden"
        return () => { document.body.style.overflow = original }
    }, [lightboxOpen])

    // Empty state — decorative placeholder.
    if (count === 0) {
        return (
            <div className={cn(
                "relative w-full overflow-hidden bg-muted/40",
                isDetail ? "h-[clamp(320px,70svh,760px)] bg-zinc-950" : "aspect-video"
            )}>
                <div className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-10",
                    index % 2 === 0 ? "from-accent to-background" : "from-primary to-background"
                )} />
                <div className="absolute inset-0 flex items-center justify-center">
                    <Code2 className="h-12 w-12 text-muted-foreground/40" />
                </div>
            </div>
        )
    }

    const hasMultiple = count > 1
    const active = slides[activeIdx]

    return (
        <>
            <div className="group/viewer relative">
                {/* Main image */}
                <div className={cn(
                    "relative w-full overflow-hidden",
                    isDetail ? "h-[clamp(320px,70svh,760px)] bg-zinc-950" : "aspect-video bg-muted/40"
                )}>
                    <Image
                        key={active.full}
                        data-testid="project-gallery-image"
                        src={active.full}
                        alt={heroAlt}
                        fill
                        sizes={isDetail ? "(min-width: 896px) 896px, 100vw" : "(min-width: 1024px) 50vw, 100vw"}
                        className="object-contain duration-300 animate-in fade-in"
                        quality={isDetail ? 95 : 90}
                        priority={isDetail || index < 2}
                    />

                    {/* Counter badge */}
                    {hasMultiple && (
                        <span className="absolute right-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
                            {activeIdx + 1} / {count}
                        </span>
                    )}

                    {/* Expand hint (detail only) */}
                    {isDetail && (
                        <button
                            type="button"
                            onClick={() => setLightboxOpen(true)}
                            aria-label="Open full-size image"
                            className="absolute left-2 top-2 rounded-full bg-black/60 p-1.5 text-white opacity-0 backdrop-blur-sm transition-opacity hover:bg-black/80 group-hover/viewer:opacity-100"
                        >
                            <Expand className="h-4 w-4" />
                        </button>
                    )}

                    {/* Prev / next arrows */}
                    {hasMultiple && (
                        <>
                            <button
                                type="button"
                                onClick={prev}
                                aria-label="Previous image"
                                className={cn(
                                    "absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-1.5 text-white backdrop-blur-sm transition-all hover:bg-black/70",
                                    isDetail ? "opacity-100" : "opacity-0 group-hover/viewer:opacity-100"
                                )}
                            >
                                <ChevronLeft className="h-5 w-5" />
                            </button>
                            <button
                                type="button"
                                onClick={next}
                                aria-label="Next image"
                                className={cn(
                                    "absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-1.5 text-white backdrop-blur-sm transition-all hover:bg-black/70",
                                    isDetail ? "opacity-100" : "opacity-0 group-hover/viewer:opacity-100"
                                )}
                            >
                                <ChevronRight className="h-5 w-5" />
                            </button>
                        </>
                    )}
                </div>

                {/* Thumbnail strip */}
                {hasMultiple && (
                    <div className="flex gap-2 overflow-x-auto bg-muted/30 px-3 py-2.5">
                        {slides.map((slide, i) => (
                            <button
                                key={slide.full}
                                type="button"
                                onClick={() => goTo(i)}
                                aria-label={`View image ${i + 1}`}
                                aria-current={i === activeIdx}
                                className={cn(
                                    "relative shrink-0 overflow-hidden rounded-md border-2 bg-zinc-950 transition-all",
                                    isDetail ? "h-14 w-20" : "h-12 w-16",
                                    i === activeIdx
                                        ? "border-accent opacity-100 ring-1 ring-accent/40"
                                        : "border-transparent opacity-60 hover:opacity-100"
                                )}
                            >
                                <Image
                                    src={slide.thumb}
                                    alt=""
                                    fill
                                    sizes="80px"
                                    className="object-contain"
                                />
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Lightbox (detail variant) */}
            {lightboxOpen && (
                <div
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 animate-in fade-in"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Image gallery"
                    onClick={() => setLightboxOpen(false)}
                >
                    <button
                        type="button"
                        onClick={() => setLightboxOpen(false)}
                        aria-label="Close"
                        className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
                    >
                        <X className="h-5 w-5" />
                    </button>

                    {/* Full image — object-contain so portrait screenshots aren't cropped */}
                    <div
                        className="relative h-full w-full max-w-5xl"
                        onClick={e => e.stopPropagation()}
                    >
                        <Image
                            key={active.full}
                            data-testid="project-lightbox-image"
                            src={active.full}
                            alt={heroAlt}
                            fill
                            sizes="100vw"
                            className="object-contain"
                            quality={100}
                        />
                    </div>

                    {hasMultiple && (
                        <>
                            <button
                                type="button"
                                onClick={e => { e.stopPropagation(); prev() }}
                                aria-label="Previous image"
                                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/20"
                            >
                                <ChevronLeft className="h-6 w-6" />
                            </button>
                            <button
                                type="button"
                                onClick={e => { e.stopPropagation(); next() }}
                                aria-label="Next image"
                                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/20"
                            >
                                <ChevronRight className="h-6 w-6" />
                            </button>
                            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-3 py-1 text-sm text-white">
                                {activeIdx + 1} / {count}
                            </span>
                        </>
                    )}
                </div>
            )}
        </>
    )
}
