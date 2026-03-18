"use client"

import React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

export type MascotState = 'idle' | 'happy' | 'wave' | 'celebrate' | 'thinking'

interface MascotCharacterProps {
  state?: MascotState
  message?: string
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

export function MascotCharacter({
  state = 'idle',
  message,
  className,
  size = 'md'
}: MascotCharacterProps) {

  const sizeClasses = {
    sm: "h-16 w-16",
    md: "h-24 w-24",
    lg: "h-40 w-40",
    xl: "h-56 w-56"
  }

  const getAnimation = () => {
    switch (state) {
      case 'happy':
        return { y: [0, -10, 0], transition: { duration: 0.8, repeat: Infinity } }
      case 'celebrate':
        return { scale: [1, 1.1, 1], transition: { duration: 0.7, repeat: Infinity } }
      case 'thinking':
        return { rotate: [0, 3, -3, 0], transition: { duration: 2, repeat: Infinity } }
      case 'wave':
        return { rotate: [0, 8, -8, 8, 0], transition: { duration: 1.5, repeat: Infinity } }
      default:
        return { y: [0, -5, 0], transition: { duration: 3, repeat: Infinity } }
    }
  }

  return (
    <div className={cn("flex flex-col items-center relative", className)} style={{ zIndex: 9999 }}>

      {/* Speech bubble */}
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute -top-28 z-[10000]"
          >
            <div className="bg-white px-5 py-3 rounded-2xl shadow-2xl border-2 border-primary/10 relative max-w-[220px]">
              <p className="text-sm font-bold text-slate-700 text-center leading-snug">
                {message}
              </p>
              {/* Bubble Tail */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-r-2 border-b-2 border-primary/10" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mascot Image Container */}
      <motion.div
        animate={getAnimation()}
        className={cn(
          "relative flex items-center justify-center rounded-full border-4 border-white shadow-2xl bg-white overflow-visible",
          sizeClasses[size]
        )}
      >
        <img
          src="/mascot/owl.png"
          alt="Owl Mascot"
          className="w-[120%] h-[120%] object-contain drop-shadow-xl"
          style={{ display: 'block', opacity: 1 }}
        />

        {state === "celebrate" && (
          <motion.div
            animate={{ opacity: [0, 1, 0], scale: [0.8, 1.4, 0.8] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute -top-4 -right-4 text-2xl"
          >
            ✨
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
