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
    <div className={cn("flex flex-col items-center relative", className)}>

      {/* Speech bubble */}
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute -top-28 z-50"
          >
            <div className="bg-white px-5 py-3 rounded-2xl shadow-xl border relative max-w-[220px]">
              <p className="text-sm font-bold text-gray-700 text-center">
                {message}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Owl */}
      <motion.div
        animate={getAnimation()}
        className={cn(
          "relative flex items-center justify-center rounded-full border-4 border-white shadow-xl bg-white overflow-visible",
          sizeClasses[size]
        )}
      >
        <img
          src="/owl.png"
          alt="Owl Mascot"
          className="w-[130%] h-[130%] object-contain"
        />

        {state === "celebrate" && (
          <motion.div
            animate={{ opacity: [0, 1, 0], scale: [0.8, 1.4, 0.8] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute -top-4 -right-4 text-xl"
          >
            ✨
          </motion.div>
        )}

      </motion.div>
    </div>
  )
}