"use client"

import React from "react"
import { motion } from "framer-motion"

interface DraggableProps {
  children: React.ReactNode
  className?: string
}

/**
 * A simple wrapper to make elements draggable using Framer Motion.
 */
export default function Draggable({ children, className }: DraggableProps) {
  return (
    <motion.div
      drag
      dragMomentum={false}
      whileDrag={{ scale: 1.05, zIndex: 100 }}
      className={className}
      style={{ touchAction: "none" }}
    >
      {children}
    </motion.div>
  )
}
