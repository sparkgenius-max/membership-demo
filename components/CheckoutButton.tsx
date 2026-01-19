"use client"

import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { useRouter } from "next/navigation"
import { Loader2, CheckCircle2 } from "lucide-react"

interface CheckoutButtonProps {
    label?: string
    className?: string
    fullWidth?: boolean
}

export function CheckoutButton({ label = "Join Now", className, fullWidth = false }: CheckoutButtonProps) {
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const router = useRouter()

    const handleCheckout = async () => {
        setLoading(true)
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 2000))

        // Set Mock Auth
        document.cookie = "membership_status=active; path=/; max-age=86400" // 1 day

        setLoading(false)
        setSuccess(true)

        // Redirect after brief success state
        setTimeout(() => {
            router.push("/dashboard")
        }, 1000)
    }

    if (success) {
        return (
            <Button size="lg" className={`bg-green-600 hover:bg-green-700 ${fullWidth ? "w-full" : "w-full md:w-auto min-w-[200px]"}`} disabled>
                <CheckCircle2 className="mr-2 h-5 w-5" />
                Welcome Aboard
            </Button>
        )
    }

    return (
        <Button
            size="lg"
            onClick={handleCheckout}
            disabled={loading}
            className={`${fullWidth ? "w-full" : "w-full md:w-auto min-w-[200px]"} text-base h-12 ${className || ""}`}
        >
            {loading ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                </>
            ) : (
                label
            )}
        </Button>
    )
}
