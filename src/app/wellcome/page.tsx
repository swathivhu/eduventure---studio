"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"

/**
 * @fileOverview Redirects legacy/misspelled route to the correct Welcome page.
 */
export default function WellcomeRedirect() {
  const router = useRouter()

  useEffect(() => {
    router.replace("/welcome")
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#E8F1F8]">
      <div className="text-center space-y-4">
        <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
        <p className="font-black text-primary animate-pulse uppercase tracking-widest text-xs">
          Preparing your mission...
        </p>
      </div>
    </div>
  )
}
