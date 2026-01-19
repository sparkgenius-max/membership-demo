import Link from "next/link"
import { Navbar } from "@/components/Navbar"
import { CheckoutButton } from "@/components/CheckoutButton"
import { Video, Users, Sparkles, BookOpen, Star, Check } from "lucide-react"
import { Button } from "@/components/ui/Button"

export const metadata = {
  title: "The Inner Circle | Spiritual Membership",
  description: "Join the high-vibe community for spiritual evolution.",
}

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 min-h-[85vh] flex flex-col justify-center items-center text-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/20 via-background to-background">
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/80 backdrop-blur border border-accent/20 text-accent-foreground text-xs font-semibold tracking-widest uppercase mb-4 shadow-sm">
            <Sparkles size={14} />
            <span>The Portal is Open</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-[1.1] text-primary tracking-tight">
            Awaken Your <br />
            <span className="italic text-accent-foreground">Divine Purpose</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light">
            Transcend the ordinary. Join an elite collective of conscious leaders mastering the art of spiritual alchemy and abundance.
          </p>

          <div className="pt-8 flex flex-col md:flex-row gap-4 justify-center items-center">
            <Link href="#membership">
              <Button size="lg" className="rounded-full px-10 h-14 text-lg">Begin Your Journey</Button>
            </Link>
            <p className="text-sm text-muted-foreground">Limitless access. Cancel anytime.</p>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 px-6 bg-white border-y border-muted/50">
        <div className="container mx-auto max-w-5xl text-center space-y-12">
          <h2 className="text-3xl md:text-4xl font-serif text-primary">The Sacred Container</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-muted/20 rounded-2xl space-y-4">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto text-accent-foreground">
                <Video size={24} />
              </div>
              <h3 className="text-xl font-medium">Ancestral Wisdom</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Weekly transmissions and live coaching to clear blockages and align your chakras.</p>
            </div>
            <div className="p-8 bg-muted/20 rounded-2xl space-y-4">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto text-accent-foreground">
                <BookOpen size={24} />
              </div>
              <h3 className="text-xl font-medium">The Akashic Library</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Unlock our vault of high-fidelity replays, meditations, and sound healing sessions.</p>
            </div>
            <div className="p-8 bg-muted/20 rounded-2xl space-y-4">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto text-accent-foreground">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-medium">Soul Tribe</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Vibrate higher with a community of peers committed to radical growth and authenticity.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Membership Tiers Section */}
      <section id="membership" className="py-32 px-6 bg-[#FBFBF9]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-serif text-primary">Choose Your Path</h2>
            <p className="text-muted-foreground text-lg">Three tiers of ascension. One destination.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-start">

            {/* Tier 1: The Seeker */}
            <PricingCard
              title="The Seeker"
              price="111"
              description="For those just beginning to awaken their dormant potential."
              features={["Access to Community", "Monthly Moon Circle", "Basic Meditation Library"]}
            />

            {/* Tier 2: The Disciple (Highlighted) */}
            <PricingCard
              title="The Disciple"
              price="333"
              isPopular
              description="The core experience. Deepen your practice with regular guidance."
              features={["Everything in Seeker", "Bi-Weekly Live Coaching", "Full Replay Access", "Private Discord Channel"]}
            />

            {/* Tier 3: The Ascended */}
            <PricingCard
              title="The Ascended"
              price="888"
              description="For leaders ready to master their reality and serve at the highest level."
              features={["Everything in Disciple", "1:1 Monthly Mentorship", "VIP Retreat Access", "Business Alchemy Mastermind"]}
            />

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center text-muted-foreground border-t border-muted">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-sm">
          <p>&copy; 2024 The Inner Circle. All rights reserved.</p>
          <span className="hidden md:inline text-muted-foreground/30">|</span>
          <a href="/login" className="hover:text-primary transition-colors">Member Login</a>
        </div>
      </footer>
    </main>
  )
}

function PricingCard({ title, price, features, description, isPopular = false }: { title: string, price: string, features: string[], description: string, isPopular?: boolean }) {
  return (
    <div className={`relative p-8 rounded-3xl border flex flex-col h-full transition-all duration-300 hover:-translate-y-1 ${isPopular ? "bg-white border-accent shadow-2xl ring-1 ring-accent/20" : "bg-white/40 border-muted hover:border-accent/50 shadow-sm"}`}>

      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-4 py-1 rounded-full text-xs font-bold tracking-wider uppercase shadow-md flex items-center gap-1">
          <Star size={12} fill="currentColor" />
          Most Loved
        </div>
      )}

      <div className="mb-6 space-y-2">
        <h3 className="text-2xl font-serif text-primary">{title}</h3>
        <div className="flex items-baseline gap-1">
          <span className="text-sm text-muted-foreground align-top mt-1">$</span>
          <span className="text-4xl font-bold tracking-tight text-primary">{price}</span>
          <span className="text-muted-foreground text-sm">/mo</span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed pt-2">{description}</p>
      </div>

      <ul className="space-y-4 mb-8 flex-1">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground/90">
            <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isPopular ? "text-accent-foreground" : "text-muted-foreground"}`} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <CheckoutButton
        label={isPopular ? "Join The Inner Circle" : "Select Plan"}
        className={isPopular ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-white border border-muted hover:bg-muted text-foreground"}
        fullWidth
      />
    </div>
  )
}
