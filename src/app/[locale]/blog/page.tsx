import { getMediumPosts } from "@/lib/services/medium"
import { Section } from "@/components/common/Section"
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, BookOpen, AlertCircle } from "lucide-react"
import { getTranslations } from "next-intl/server"
import Link from "next/link"
import { cn } from "@/lib/utils"

export const revalidate = 3600 // Cache for 1 hour

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params
    const t = await getTranslations({ locale, namespace: 'Navigation' })
    return {
        title: `${t('blog')} | Jamshidbek`,
        description: "Latest writing on architecture, Android, and product engineering.",
    }
}

export default async function BlogPage() {
    const posts = await getMediumPosts()
    const t = await getTranslations('Sections.Blog')
    const tCommon = await getTranslations('Common')
    // Assuming Common namespace exists or creating fallback. 
    // Actually, I'll use hardcoded for now or add to Sections.Blog

    return (
        <div className="pt-4">
            <Section
                id="blog"
                title={t('title')}
                subtitle={t('subtitle')}
            >
                {posts.length > 0 ? (
                    <div className="grid gap-6 md:gap-8 lg:grid-cols-2">
                        {posts.map((post, index) => (
                            <Card
                                key={post.link}
                                className="flex flex-col overflow-hidden border-border/40 bg-card/60 transition-all hover:border-accent/50 hover:shadow-md group"
                            >
                                <div className="relative h-48 w-full overflow-hidden bg-muted/50">
                                    {post.thumbnail ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img
                                            src={post.thumbnail}
                                            alt={post.title}
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        // Placeholder if no image
                                        <div className="h-full w-full p-6">
                                            <div className={cn(
                                                "h-full w-full rounded-md opacity-20 bg-gradient-to-br",
                                                index % 2 === 0 ? "from-accent to-background" : "from-primary to-background"
                                            )} />
                                            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/40">
                                                <BookOpen className="h-12 w-12" />
                                            </div>
                                        </div>
                                    )}

                                    <div className="absolute top-4 right-4">
                                        <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
                                            Medium
                                        </Badge>
                                    </div>
                                </div>

                                <CardHeader>
                                    <div className="mb-2 text-sm text-muted-foreground">
                                        {post.pubDate}
                                    </div>
                                    <CardTitle className="text-xl leading-tight group-hover:text-accent transition-colors">
                                        <Link href={post.link} target="_blank">
                                            {post.title}
                                        </Link>
                                    </CardTitle>
                                </CardHeader>

                                <CardContent className="flex-1">
                                    <CardDescription className="line-clamp-3 text-base">
                                        {post.excerpt}
                                    </CardDescription>

                                    {post.categories.length > 0 && (
                                        <div className="mt-4 flex flex-wrap gap-2">
                                            {post.categories.map(cat => (
                                                <Badge key={cat} variant="outline" className="text-xs font-normal opacity-70">
                                                    {cat}
                                                </Badge>
                                            ))}
                                        </div>
                                    )}
                                </CardContent>

                                <CardFooter>
                                    <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                                        <Link href={post.link} target="_blank">
                                            {t('readOnMedium')} <ArrowUpRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                ) : (
                    // Fallback UI
                    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border p-12 text-center">
                        <div className="mb-4 rounded-full bg-muted p-4">
                            <AlertCircle className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <h3 className="text-lg font-semibold">{t('fallbackTitle')}</h3>
                        <p className="mb-6 max-w-sm text-muted-foreground">
                            {t('fallbackDesc')}
                        </p>
                        <Button asChild variant="outline">
                            <Link href="https://medium.com/@jamshidbekboynazarov" target="_blank">
                                Open Medium Profile <ArrowUpRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                )}
            </Section>
        </div>
    )
}
