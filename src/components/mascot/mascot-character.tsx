"use client"

import React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Bot, Sparkles } from "lucide-react"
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
    sm: "h-12 w-12",
    md: "h-20 w-20",
    lg: "h-32 w-32",
    xl: "h-48 w-48"
  }

  const iconSizes = {
    sm: 24,
    md: 40,
    lg: 64,
    xl: 96
  }

  const getAnimation = () => {
    switch (state) {
      case 'happy':
        return {
          y: [0, -20, 0],
          scale: [1, 1.1, 1],
          rotate: [0, 5, -5, 0],
          transition: { duration: 0.5, repeat: Infinity }
        }
      case 'wave':
        return {
          rotate: [0, 15, -15, 15, -15, 0],
          transition: { duration: 1.5, repeat: Infinity }
        }
      case 'celebrate':
        return {
          scale: [1, 1.2, 1],
          y: [0, -30, 0, -15, 0],
          rotate: [0, 10, -10, 10, -10, 0],
          transition: { duration: 0.8, repeat: Infinity }
        }
      case 'thinking':
        return {
          opacity: [1, 0.7, 1],
          scale: [1, 0.98, 1],
          transition: { duration: 2, repeat: Infinity }
        }
      case 'idle':
      default:
        return {
          y: [0, -10, 0],
          transition: { duration: 3, repeat: Infinity, ease: "easeInOut" }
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
            className="absolute -top-24 z-20"
          >
            <div className="bg-white px-6 py-3 rounded-[2rem] shadow-2xl border-4 border-primary/10 relative min-w-[200px] max-w-[280px]">
              <p className="text-xs font-black text-slate-700 italic text-center leading-relaxed">
                "{message}"
              </p>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-b-4 border-r-4 border-primary/10 rotate-45" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        animate={getAnimation()}
        className={cn(
          "rounded-[2.5rem] flex items-center justify-center shadow-xl border-4 border-white transition-colors relative overflow-hidden",
          state === 'celebrate' ? "bg-accent shadow-accent/20" : "bg-primary shadow-primary/20",
          sizeClasses[size]
        )}
      >
        <div className="relative">
          <Bot size={iconSizes[size]} className="text-white opacity-20" />
          
          {/* Custom Face Overlay to make it a "Character" */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
            <div className="flex gap-2">
              <motion.div 
                animate={state === 'thinking' ? { scaleY: [1, 0.2, 1] } : {}}
                transition={{ repeat: Infinity, duration: 3 }}
                className="w-2 h-2 bg-white rounded-full" 
              />
              <motion.div 
                animate={state === 'thinking' ? { scaleY: [1, 0.2, 1] } : {}}
                transition={{ repeat: Infinity, duration: 3, delay: 0.1 }}
                className="w-2 h-2 bg-white rounded-full" 
              />
            </div>
            <motion.div 
              animate={state === 'happy' || state === 'celebrate' ? { scale: [1, 1.2, 1] } : {}}
              className={cn(
                "w-4 h-1 bg-white rounded-full",
                (state === 'happy' || state === 'celebrate') ? "h-2 rounded-b-full" : ""
              )} 
            />
          </div>
        </div>
        
        {state === 'celebrate' && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none"
          >
            <Sparkles size={iconSizes[size] * 1.5} className="text-white" />
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
