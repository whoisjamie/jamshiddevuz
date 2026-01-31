import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <Card className="w-full max-w-md border-border bg-card">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-muted">
            <span className="text-3xl font-bold">JB</span>
          </div>
          <CardTitle className="text-2xl font-bold">Jamshidbek Boynazarov</CardTitle>
          <CardDescription>Senior Frontend Engineer</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-center">
          <div className="flex flex-wrap justify-center gap-2">
            <Badge variant="secondary">Next.js</Badge>
            <Badge variant="secondary">TypeScript</Badge>
            <Badge variant="secondary">Tailwind</Badge>
          </div>

          <div className="flex justify-center gap-4">
            <Button>View Projects</Button>
            <Button variant="outline">Contact Me</Button>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
