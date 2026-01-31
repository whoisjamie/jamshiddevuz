import Link from "next/link"
import { cn } from "@/lib/utils"

interface NavLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    href: string
    children: React.ReactNode
}

export function NavLink({ href, children, className, ...props }: NavLinkProps) {
    return (
        <Link
            href={href}
            className={cn(
                "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                className
            )}
            {...props}
        >
            {children}
        </Link>
    )
}
