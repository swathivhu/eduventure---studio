"use client"

import React from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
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
    xl: "h-64 w-64"
  }

  const imageDimensions = {
    sm: 64,
    md: 96,
    lg: 160,
    xl: 256
  }

  // Map state to the specific owl image files requested
  const getMascotImage = () => {
    switch (state) {
      case 'happy':
        return "/mascot/owl-dance.png"
      case 'celebrate':
        return "/mascot/owl-celebrate.png"
      case 'thinking':
        return "/mascot/owl-thinking.png"
      case 'wave':
        return "/mascot/owl-wave.png"
      case 'idle':
      default:
        return "/mascot/owl-wave.png"
    }
  }

  const getAnimation = () => {
    switch (state) {
      case 'happy':
        return {
          y: [0, -15, 0],
          rotate: [0, 5, -5, 0],
          transition: { duration: 0.6, repeat: Infinity }
        }
      case 'celebrate':
        return {
          scale: [1, 1.1, 1],
          y: [0, -25, 0],
          rotate: [0, 10, -10, 10, 0],
          transition: { duration: 0.8, repeat: Infinity }
        }
      case 'thinking':
        return {
          x: [0, -2, 2, -2, 0],
          opacity: [1, 0.9, 1],
          transition: { duration: 2, repeat: Infinity }
        }
      case 'wave':
        return {
          rotate: [0, 10, -10, 10, -10, 0],
          transition: { duration: 2, repeat: Infinity }
        }
      case 'idle':
      default:
        return {
          y: [0, -8, 0],
          transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }
    }
  }

  return (
    <div className={cn("flex flex-col items-center relative group", className)}>
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            className="absolute -top-28 z-20"
          >
            <div className="bg-white px-6 py-4 rounded-[2.5rem] shadow-2xl border-4 border-primary/10 relative min-w-[220px] max-w-[300px]">
              <p className="text-sm font-black text-slate-700 italic text-center leading-relaxed">
                "{message}"
              </p>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-5 h-5 bg-white border-b-4 border-r-4 border-primary/10 rotate-45" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        animate={getAnimation()}
        className={cn(
          "relative flex items-center justify-center transition-all",
          sizeClasses[size]
        )}
      >
        <Image 
          src={getMascotImage()} 
          alt="Owl Mascot"
          width={imageDimensions[size]}
          height={imageDimensions[size]}
          className="object-contain"
          priority
          onError={(e) => {
            // Fallback to wave if specific state image is missing
            const target = e.target as HTMLImageElement;
            if (target.src !== "/mascot/owl-wave.png") {
              target.src = "/mascot/owl-wave.png";
            }
          }}
        />
        
        {/* Decorative Sparkles for Celebration */}
        {state === 'celebrate' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute -top-4 -right-4 text-yellow-400"
          >
            ✨
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
