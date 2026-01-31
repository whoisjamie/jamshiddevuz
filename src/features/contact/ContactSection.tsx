"use client"

import { Mail, MapPin, Download, Send, Github, Linkedin } from "lucide-react"
import { Section } from "@/components/common/Section"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

export function ContactSection() {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log("Form submitted")
    }

    return (
        <Section
            id="contact"
            title="Get in Touch"
            subtitle="Have a project in mind or want to discuss backend architecture? Let's connect."
        >
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
                {/* Contact Info Column */}
                <div className="flex flex-col justify-center space-y-8">
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold">Let&apos;s Connect</h3>
                        <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
                            I&apos;m always open to discussing new backend architectures, database optimizations, or just geeking out over API design.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                                <Mail className="h-6 w-6 text-accent" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Email</p>
                                <a href="mailto:hello@jamshid.dev" className="text-lg font-semibold hover:text-accent">
                                    hello@jamshid.dev
                                </a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                                <MapPin className="h-6 w-6 text-accent" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Location</p>
                                <p className="text-lg font-semibold">Tashkent, Uzbekistan</p>
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4">
                            <Button variant="outline" size="icon" className="h-10 w-10 text-muted-foreground hover:text-accent">
                                <Link href="#" aria-label="GitHub">
                                    <Github className="h-5 w-5" />
                                </Link>
                            </Button>
                            <Button variant="outline" size="icon" className="h-10 w-10 text-muted-foreground hover:text-accent">
                                <Link href="#" aria-label="LinkedIn">
                                    <Linkedin className="h-5 w-5" />
                                </Link>
                            </Button>
                        </div>
                    </div>

                    <div className="pt-2">
                        <Button className="w-full sm:w-auto" variant="outline" asChild>
                            <Link href="/cv.pdf">
                                Download CV <Download className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                </div>

                {/* Contact Form Column */}
                <Card className="border-border/40 bg-card/60 backdrop-blur-sm">
                    <CardContent className="p-6 sm:p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="name">Name</Label>
                                <Input id="name" placeholder="John Doe" className="bg-background/50" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="john@example.com" className="bg-background/50" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="message">Message</Label>
                                <Textarea
                                    id="message"
                                    placeholder="Tell me about your project context, tech stack, and goals..."
                                    className="min-h-[120px] bg-background/50"
                                />
                            </div>
                            <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                                Send Message <Send className="ml-2 h-4 w-4" />
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </Section>
    )
}
