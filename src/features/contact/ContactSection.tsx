"use client"

import * as React from "react"
import { Mail, MapPin, Download, Send, Github, Linkedin } from "lucide-react"
import { useTranslations, useLocale } from "next-intl"
import { Section } from "@/components/common/Section"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { SITE_CONFIG } from "@/lib/constants"

export function ContactSection() {
    const t = useTranslations('Contact')
    const locale = useLocale()
    const [loading, setLoading] = React.useState(false)
    const [success, setSuccess] = React.useState(false)
    const [error, setError] = React.useState<string | null>(null)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const form = e.currentTarget
        setLoading(true)
        setError(null)
        setSuccess(false)

        const formData = new FormData(form)
        const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            message: formData.get("message"),
            locale: locale,
            website: formData.get("website"), // Honeypot
        }

        const controller = new AbortController()
        const timeout = window.setTimeout(() => controller.abort(), 5000)
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
                signal: controller.signal,
            })

            const result = await res.json()

            if (!res.ok || !result.ok) {
                throw new Error(result.error || t('formError'))
            }

            setSuccess(true)
            // Reset form (optional, or keep it filled)
            form.reset()
        } catch (err) {
            setError(err instanceof DOMException && err.name === "AbortError" ? t('formError') : err instanceof Error ? err.message : t('formError'))
        } finally {
            window.clearTimeout(timeout)
            setLoading(false)
        }
    }

    return (
        <Section
            id="contact"
            title={t('title')}
            subtitle={t('subtitle')}
            className="py-4 md:py-8"
        >
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
                {/* Contact Info Column */}
                <div className="flex flex-col justify-center space-y-6">
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold">{t('letsConnect')}</h3>
                        <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
                            {t('description')}
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                                <Mail className="h-5 w-5 text-accent" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">{t('emailLabel')}</p>
                                <a href={SITE_CONFIG.links.email} className="text-base font-semibold hover:text-accent">
                                    jamshidboynazarov0@gmail.com
                                </a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                                <MapPin className="h-5 w-5 text-accent" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">{t('locationLabel')}</p>
                                <p className="text-base font-semibold">Namangan, Uzbekistan</p>
                            </div>
                        </div>

                        <div className="flex gap-4 pt-2">
                            <Button variant="outline" size="icon" className="h-9 w-9 text-muted-foreground hover:text-accent" asChild>
                                <Link href={SITE_CONFIG.links.github} aria-label="GitHub" target="_blank">
                                    <Github className="h-4 w-4" />
                                </Link>
                            </Button>
                            <Button variant="outline" size="icon" className="h-9 w-9 text-muted-foreground hover:text-accent" asChild>
                                <Link href={SITE_CONFIG.links.linkedin} aria-label="LinkedIn" target="_blank">
                                    <Linkedin className="h-4 w-4" />
                                </Link>
                            </Button>
                            <Button variant="outline" size="icon" className="h-9 w-9 text-muted-foreground hover:text-accent" asChild>
                                <Link href={SITE_CONFIG.links.telegram} aria-label="Telegram" target="_blank">
                                    <Send className="h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                    </div>

                    <div className="pt-2">
                        {SITE_CONFIG.cvAvailable ? (
                            <Button className="w-full sm:w-auto h-10" variant="outline" asChild>
                                <a href={SITE_CONFIG.cvPath} download>
                                    {t('downloadCv')} <Download className="ml-2 h-4 w-4" />
                                </a>
                            </Button>
                        ) : (
                            <Button className="w-full sm:w-auto" variant="outline" disabled aria-disabled="true">
                                Resume Unavailable
                            </Button>
                        )}
                    </div>
                </div>

                {/* Contact Form Column */}
                <Card className="border-border/40 bg-card/60 backdrop-blur-sm">
                    <CardContent className="p-6">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Honeypot Field - Hidden */}
                            <div className="hidden">
                                <Label htmlFor="website">Website</Label>
                                <Input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="name">{t('formName')}</Label>
                                    <Input id="name" name="name" placeholder="John Doe" className="bg-background/50 h-9" required minLength={2} maxLength={80} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">{t('formEmail')}</Label>
                                    <Input id="email" name="email" type="email" placeholder="john@example.com" className="bg-background/50 h-9" required />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="message">{t('formMessage')}</Label>
                                <Textarea
                                    id="message"
                                    name="message"
                                    placeholder=""
                                    className="min-h-[100px] bg-background/50"
                                    required
                                    minLength={10}
                                    maxLength={2000}
                                />
                            </div>

                            {error && (
                                <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                                    {error}
                                </div>
                            )}

                            {success ? (
                                <div className="rounded-md bg-green-500/10 p-4 text-center text-green-500">
                                    <p className="font-semibold">{t('formSuccessTitle')}</p>
                                    <p className="text-sm">{t('formSuccessDesc')}</p>
                                </div>
                            ) : (
                                <Button
                                    type="submit"
                                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                                    disabled={loading}
                                >
                                    {loading ? t('formSending') : (
                                        <>{t('formSend')} <Send className="ml-2 h-4 w-4" /></>
                                    )}
                                </Button>
                            )}
                        </form>
                    </CardContent>
                </Card>
            </div>
        </Section>
    )
}
