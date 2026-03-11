"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

export default function WelcomePage() {
  const router = useRouter()

  const message =
    "Hi Explorer! 👋 I'm Nova the Bunny. I'll guide you through your learning adventure!"

  const [text, setText] = useState("")
  const [index, setIndex] = useState(0)
  const [jump, setJump] = useState(false)

  /* Typing animation */
  useEffect(() => {
    if (index < message.length) {
      const timer = setTimeout(() => {
        setText(prev => prev + message[index])
        setIndex(prev => prev + 1)
      }, 35)
      return () => clearTimeout(timer)
    }
  }, [index, message])

  /* Button Click */
  const startAdventure = () => {
    /* Bunny jump */
    setJump(true)

    /* Confetti - Dynamic import to handle SSR and package resolution issues */
    import('canvas-confetti').then((confetti) => {
      confetti.default({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      })
    }).catch(err => console.error("Confetti failed to launch:", err))

    /* Sound */
    const audio = new Audio("/success.mp3")
    audio.volume = 0.4
    audio.play().catch(() => {/* ignore if sound blocked or missing */})

    setTimeout(() => {
      router.push("/onboarding")
    }, 900)
  }

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#E8F1F8] to-[#d6e6f5] overflow-hidden">
      {/* Background glow */}
      <div className="absolute w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-30 animate-pulse top-10 left-10"></div>
      <div className="absolute w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-30 animate-pulse bottom-10 right-10"></div>

      {/* Bunny */}
      <div className={`mb-8 ${jump ? "animate-[jump_0.6s_ease]" : "animate-[float_3s_ease-in-out_infinite]"}`}>
        <img
          src="/waving1.gif"
          alt="Nova Bunny"
          className="w-64 drop-shadow-2xl"
        />
      </div>

      {/* Speech bubble */}
      <div className="bg-white shadow-2xl px-12 py-8 rounded-[35px] text-center max-w-xl text-lg font-medium leading-relaxed animate-[pop_0.6s_ease]">
        {text}
        <span className="animate-pulse">|</span>
      </div>

      {/* Start button */}
      <Button
        onClick={startAdventure}
        className="mt-10 text-xl px-16 py-7 rounded-full bg-green-600 hover:bg-green-700 shadow-xl hover:scale-110 transition-all duration-300 animate-pulse"
      >
        Yes, Let's Go!!! 🚀
      </Button>

      {/* Animations */}
      <style jsx>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-14px); }
          100% { transform: translateY(0px); }
        }
        @keyframes pop {
          0% { transform: scale(0.7); opacity:0; }
          100% { transform: scale(1); opacity:1; }
        }
        @keyframes jump {
          0% { transform: translateY(0); }
          50% { transform: translateY(-60px); }
          100% { transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}