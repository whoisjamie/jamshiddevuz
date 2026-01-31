import { Container } from "@/components/common/Container"
import { Logo } from "@/components/common/Logo"
import { NavLink } from "@/components/common/NavLink"

export function SiteFooter() {
    return (
        <footer className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <Container className="flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
                <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
                    <Logo variant="mark" className="h-6 w-6" />
                    <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                        Built by <span className="font-medium text-foreground">Jamshidbek</span>.
                        Scalable digital products.
                    </p>
                </div>
                <div className="flex gap-4">
                    {/* Placeholder Social Links */}
                    <NavLink href="#" aria-label="GitHub">GitHub</NavLink>
                    <NavLink href="#" aria-label="LinkedIn">LinkedIn</NavLink>
                    <NavLink href="#" aria-label="X">X</NavLink>
                </div>
            </Container>
        </footer>
    )
}
