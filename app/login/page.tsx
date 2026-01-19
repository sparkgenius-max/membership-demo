"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/Button"
import { Sparkles } from "lucide-react"
import Link from "next/link"

export default function LoginPage() {
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        // Simulate auth
        await new Promise(r => setTimeout(r, 1000))
        document.cookie = "membership_status=active; path=/; max-age=86400"

        router.push("/dashboard")
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#F5F5F0] px-4">
            <Link href="/" className="mb-8 group">
                <div className="flex flex-col items-center gap-2">
                    <div className="p-3 bg-primary text-primary-foreground rounded-full group-hover:rotate-12 transition-transform">
                        <Sparkles size={24} />
                    </div>
                    <span className="font-serif text-xl tracking-wide">The Inner Circle</span>
                </div>
            </Link>

            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl space-y-6">
                <div className="text-center space-y-2">
                    <h1 className="text-2xl font-serif">Member Login</h1>
                    <p className="text-muted-foreground text-sm">Welcome home. Enter your credentials.</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium ml-1">Email Address</label>
                        <input
                            type="email"
                            required
                            placeholder="you@example.com"
                            className="w-full h-11 px-4 rounded-lg bg-muted/30 border border-muted focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium ml-1">Password</label>
                        <input
                            type="password"
                            required
                            placeholder="••••••••"
                            className="w-full h-11 px-4 rounded-lg bg-muted/30 border border-muted focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                    </div>

                    <Button type="submit" disabled={loading} className="w-full">
                        {loading ? "Entering..." : "Enter the Circle"}
                    </Button>
                </form>

                <div className="text-center text-xs text-muted-foreground">
                    <Link href="/" className="hover:underline">Not a member? Join us.</Link>
                </div>
            </div>
        </div>
    )
}
