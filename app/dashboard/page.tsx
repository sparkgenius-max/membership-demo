import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { Navbar } from "@/components/Navbar"
import { PlayCircle, Calendar, Clock, Lock } from "lucide-react"
import { Button } from "@/components/ui/Button"

export default async function DashboardPage() {
    // Mock Auth Check
    const cookieStore = await cookies()
    const hasAccess = cookieStore.get("membership_status")?.value === "active"

    if (!hasAccess) {
        // If not a member, redirect to sales page (The Gate logic)
        redirect("/")
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <main className="container mx-auto px-6 pt-32 pb-20">

                {/* Welcome Header */}
                <header className="mb-12">
                    <h1 className="text-4xl font-serif text-primary mb-2">Welcome back to the Circle.</h1>
                    <p className="text-muted-foreground">Your journey continues here.</p>
                </header>

                {/* Section 1: Next Live Call */}
                <section className="mb-16 p-8 rounded-2xl bg-white border border-muted shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 text-accent-foreground font-medium uppercase tracking-wider text-xs">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            Next Gathering
                        </div>
                        <h2 className="text-3xl font-serif">Full Moon Ceremony & Coaching</h2>
                        <div className="flex gap-6 text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <Calendar size={18} />
                                <span>Oct 24, 2024</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock size={18} />
                                <span>10:00 AM PST</span>
                            </div>
                        </div>
                    </div>

                    <Button size="lg" className="shrink-0 bg-primary/5 hover:bg-primary/10 text-primary hover:shadow-none border-0">
                        Join Zoom Room
                    </Button>
                </section>

                {/* Section 2: Replay Library */}
                <section>
                    <h2 className="text-2xl font-serif mb-6 flex items-center gap-2">
                        <PlayCircle className="text-accent-foreground" />
                        Wisdom Library
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { id: 1, title: "Manifesting Abundance", image: "/thumbnail_abundance.png" },
                            { id: 2, title: "Healing the Inner Child", image: "/thumbnail_healing.png" },
                            { id: 3, title: "The Art of Surrender", image: "/thumbnail_wisdom.png" },
                            { id: 4, title: "Ancestral Clearing", image: "/thumbnail_healing.png" },
                            { id: 5, title: "Money Mindset Mastery", image: "/thumbnail_abundance.png" },
                            { id: 6, title: "Shadow Work Basics", image: "/thumbnail_wisdom.png" },
                        ].map((item) => (
                            <div key={item.id} className="group cursor-pointer">
                                <div className="relative aspect-video bg-muted rounded-xl mb-3 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />

                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="w-14 h-14 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-all">
                                            <PlayCircle className="w-6 h-6 text-primary ml-0.5" />
                                        </div>
                                    </div>
                                </div>
                                <h3 className="font-serif text-lg text-primary group-hover:text-accent-foreground transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-muted-foreground flex items-center gap-2">
                                    <span>Recorded {item.id} weeks ago</span>
                                    <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
                                    <span>60 min</span>
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

            </main>
        </div>
    )
}
