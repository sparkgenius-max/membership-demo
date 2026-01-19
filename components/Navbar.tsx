import Link from "next/link"
import { Button } from "./ui/Button"
import { Sparkles } from "lucide-react"

export function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-muted">
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="p-2 bg-primary text-primary-foreground rounded-full group-hover:rotate-12 transition-transform">
                        <Sparkles size={18} />
                    </div>
                    <span className="text-xl font-serif tracking-wide font-medium">The Inner Circle</span>
                </Link>

                <div className="flex items-center gap-4">
                    <Link href="/dashboard">
                        <Button variant="ghost" size="sm">Members Area</Button>
                    </Link>
                    <Link href="/#join">
                        <Button size="sm">Join Now</Button>
                    </Link>
                </div>
            </div>
        </nav>
    )
}
