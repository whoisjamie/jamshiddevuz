"use client"

import { useState } from "react"
import Image from "next/image"
import { Code2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { ProjectGalleryImage } from "@/types/project"

interface ProjectImageViewerProps {
    heroUrl?: string
    heroAlt: string
    gallery?: ProjectGalleryImage[]
    index: number
}

export function ProjectImageViewer({ heroUrl, heroAlt, gallery = [], index }: ProjectImageViewerProps) {
    const allImages: string[] = []
    if (heroUrl) allImages.push(heroUrl)
    gallery.forEach(img => {
        const url = img.imageUrl
        if (url && !allImages.includes(url)) allImages.push(url)
    })

    const [activeIdx, setActiveIdx] = useState(0)
    const activeUrl = allImages[activeIdx]

    if (allImages.length === 0) {
        return (
            <div className="relative h-48 w-full overflow-hidden bg-muted/50 p-6">
                <div className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-10",
                    index % 2 === 0 ? "from-accent to-background" : "from-primary to-background"
                )} />
                <div className="flex h-full w-full items-center justify-center rounded-md border border-border/50 bg-background/50 backdrop-blur-sm">
                    <Code2 className="h-12 w-12 text-muted-foreground/40" />
                </div>
            </div>
        )
    }

    const thumbnails = gallery
        .map(img => img.thumbnailUrl ?? img.imageUrl)
        .filter(Boolean) as string[]
    if (heroUrl) thumbnails.unshift(heroUrl)
    const uniqueThumbnails = [...new Set(thumbnails)]

    return (
        <div className="relative">
            <div className="relative h-48 w-full overflow-hidden">
                <Image
                    src={activeUrl}
                    alt={heroAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-opacity duration-300"
                    priority={index < 2}
                />
            </div>

            {uniqueThumbnails.length > 1 && (
                <div className="flex gap-1.5 overflow-x-auto px-3 py-2 bg-muted/30">
                    {uniqueThumbnails.map((url, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveIdx(i)}
                            className={cn(
                                "relative h-10 w-14 shrink-0 overflow-hidden rounded border-2 transition-all",
                                i === activeIdx
                                    ? "border-accent opacity-100"
                                    : "border-transparent opacity-50 hover:opacity-80"
                            )}
                            aria-label={`View image ${i + 1}`}
                        >
                            <Image
                                src={url}
                                alt=""
                                fill
                                sizes="56px"
                                className="object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}
