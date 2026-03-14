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
    xl: "h-64 w-64"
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
          scale: [1, 0.98, 1],
          transition: { duration: 2, repeat: Infinity }
        }
      case 'wave':
        return {
          rotate: [0, 10, -10, 10, -10, 0],
          y: [0, -5, 0],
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
    <div className={cn("flex flex-col items-center relative", className)}>
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            className="absolute -top-36 z-[60]"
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
        initial={{ opacity: 1, scale: 1 }}
        animate={getAnimation()}
        className={cn(
          "relative flex items-center justify-center transition-all rounded-full border-4 border-white shadow-2xl bg-white overflow-hidden",
          sizeClasses[size]
        )}
      >
        {/* Added bg-primary/5 as a visual anchor in case image load is delayed */}
        <div className="absolute inset-0 bg-primary/5" />
        
        <img 
          src="/mascot/owl.png" 
          alt="Owl Mascot"
          className="w-full h-full object-contain p-2 relative z-10"
          style={{ minWidth: '100%', minHeight: '100%' }}
        />
        
        {/* Decorative Sparkles for Celebration */}
        {state === 'celebrate' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0], scale: [0.8, 1.5, 0.8] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute -top-4 -right-4 text-2xl z-20"
          >
            ✨
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
