"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useState, useEffect, useRef } from "react"

/**
 * @fileOverview Welcome page featuring Nova the Bunny.
 * Uses a pre-loaded confetti library to avoid dynamic import issues during interaction.
 */
export default function WelcomePage() {
  const router = useRouter()
  const confettiRef = useRef<any>(null)

  const message = "Hi Explorer! 👋 I'm Nova the Bunny. I'll guide you through your learning adventure!"

  const [text, setText] = useState("")
  const [index, setIndex] = useState(0)
  const [jump, setJump] = useState(false)

  // Pre-load confetti on mount to avoid runtime resolution issues during user interaction
  useEffect(() => {
    import('canvas-confetti')
      .then((module) => {
        confettiRef.current = module.default
      })
      .catch((err) => console.error("Could not load confetti:", err))
  }, [])

  // Typing animation for the welcome message
  useEffect(() => {
    if (index < message.length) {
      const timer = setTimeout(() => {
        setText((prev) => prev + message[index])
        setIndex((prev) => prev + 1)
      }, 35)
      return () => clearTimeout(timer)
    }
  }, [index, message])

  const startAdventure = () => {
    // Trigger bunny animation
    setJump(true)

    // Fire confetti if library loaded successfully
    if (confettiRef.current) {
      confettiRef.current({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#2A8CDC', '#0DE6E6', '#FFD700', '#A855F7']
      })
    }

    // Play celebration sound
    const audio = new Audio("/success.mp3")
    audio.volume = 0.3
    audio.play().catch(() => {
      // Browsers often block audio without prior interaction; ignore errors
    })

    // Navigate to onboarding after a short delay for animation visibility
    setTimeout(() => {
      router.push("/onboarding")
    }, 1000)
  }

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#E8F1F8] to-[#d6e6f5] overflow-hidden p-6">
      {/* Background decorative glows */}
      <div className="absolute w-96 h-96 bg-primary/10 rounded-full blur-[100px] -top-20 -left-20 animate-pulse" />
      <div className="absolute w-96 h-96 bg-accent/10 rounded-full blur-[100px] -bottom-20 -right-20 animate-pulse" />

      {/* Mascot Container */}
      <div className={`mb-10 relative z-10 ${jump ? "animate-bounce" : "animate-[float_3s_ease-in-out_infinite]"}`}>
        <img
          src="/waving1.gif"
          alt="Nova Bunny"
          className="w-64 md:w-80 drop-shadow-2xl"
        />
      </div>

      {/* Speech bubble */}
      <div className="relative z-10 bg-white shadow-2xl px-10 py-8 rounded-[40px] text-center max-w-xl text-xl font-bold text-slate-700 leading-relaxed border-4 border-primary/5 animate-in fade-in zoom-in duration-500">
        {text}
        <span className="inline-block w-1 h-6 bg-primary ml-1 animate-pulse">|</span>
        
        {/* Tail of speech bubble */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-white rotate-45 border-r-4 border-b-4 border-primary/5" />
      </div>

      {/* Start button */}
      <Button
        onClick={startAdventure}
        className="relative z-10 mt-12 text-2xl px-20 py-8 rounded-full bg-green-600 hover:bg-green-700 shadow-[0_15px_30px_-10px_rgba(22,163,74,0.4)] hover:scale-110 transition-all duration-300 font-black tracking-tight"
      >
        Yes, Let's Go!!! 🚀
      </Button>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  )
}
