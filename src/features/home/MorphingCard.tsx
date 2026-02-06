"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { useTranslations } from "next-intl"
import { User, RefreshCcw } from "lucide-react"
import { cn } from "@/lib/utils"

export function MorphingCard() {
    const t = useTranslations('Hero')
    const [isImageVisible, setIsImageVisible] = useState(true)
    const [displayedText, setDisplayedText] = useState("")
    const [isTyping, setIsTyping] = useState(false)
    const longBio = t('longBio')

    // Initial timer to switch from image to text
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsImageVisible(false)
        }, 3000) // 3 seconds delay

        return () => clearTimeout(timer)
    }, [])

    // Typewriter effect logic
    useEffect(() => {
        if (!isImageVisible) {
            // Reset text when switching to text view
            setDisplayedText("")
            setIsTyping(true)

            let currentIndex = 0
            const typeInterval = setInterval(() => {
                if (currentIndex < longBio.length) {
                    setDisplayedText((prev) => longBio.slice(0, currentIndex + 1))
                    currentIndex++
                } else {
                    setIsTyping(false)
                    clearInterval(typeInterval)
                }
            }, 20) // Speed of typing

            return () => clearInterval(typeInterval)
        }
    }, [isImageVisible, longBio])

    const handleToggle = () => {
        setIsImageVisible(!isImageVisible)
    }

    return (
        <div
            className="group relative aspect-square w-full max-w-[500px] overflow-hidden rounded-2xl border border-border/40 bg-card/30 p-2 shadow-2xl backdrop-blur-sm transition-all duration-500 hover:border-accent/30"
            onClick={handleToggle}
        >
            <div className="relative h-full w-full overflow-hidden rounded-xl bg-muted/20">
                {/* Image Layer */}
                <div
                    className={cn(
                        "absolute inset-0 z-20 transition-opacity duration-1000 ease-in-out flex items-center justify-center bg-background",
                        isImageVisible ? "opacity-100" : "opacity-0 pointer-events-none"
                    )}
                >
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-accent/5 to-background z-0">
                        <User className="h-32 w-32 text-accent/20" />
                    </div>

                    <Image
                        src="/me.png"
                        alt="Jamshid Boynazarov"
                        fill
                        priority
                        className="object-cover z-10"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />

                    {/* Decorative Elements */}
                    <div className="absolute -right-12 -top-12 h-64 w-64 rounded-full bg-accent/5 blur-3xl z-0" />
                    <div className="absolute -bottom-12 -left-12 h-64 w-64 rounded-full bg-primary/5 blur-3xl z-0" />
                </div>

                {/* Text Layer (Typewriter) */}
                <div
                    className={cn(
                        "absolute inset-0 z-10 flex flex-col justify-center p-6 md:p-8 text-left bg-card/50 backdrop-blur-md transition-opacity duration-1000",
                        !isImageVisible ? "opacity-100" : "opacity-0"
                    )}
                >
                    <div className="prose prose-invert max-w-none">
                        <p className="whitespace-pre-wrap text-sm md:text-base leading-relaxed text-foreground font-mono">
                            {displayedText}
                            {isTyping && <span className="animate-pulse text-accent">|</span>}
                        </p>
                    </div>
                </div>

                {/* Toggle Hint */}
                <div className="absolute top-4 right-4 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                        onClick={(e) => { e.stopPropagation(); handleToggle(); }}
                        className="rounded-full bg-background/20 p-2 hover:bg-background/40 backdrop-blur-md transition-colors"
                        title={isImageVisible ? "Read Bio" : "Show Photo"}
                    >
                        <RefreshCcw className="h-4 w-4 text-muted-foreground" />
                    </button>
                </div>
            </div>
        </div>
    )
}
