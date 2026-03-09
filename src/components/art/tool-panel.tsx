"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import { 
  Pencil, 
  Brush, 
  Eraser, 
  Square, 
  Circle, 
  Star, 
  Triangle,
  Stamp,
  Trash2,
  Type,
  PaintBucket,
  Minus
} from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

interface ToolPanelProps {
  activeTool: string
  onToolChange: (tool: any) => void
  onClear: () => void
}

const TOOLS = [
  { id: 'pencil', icon: Pencil, label: 'Pencil' },
  { id: 'brush', icon: Brush, label: 'Brush' },
  { id: 'eraser', icon: Eraser, label: 'Eraser' },
  { id: 'line', icon: Minus, label: 'Line Tool' },
  { id: 'rect', icon: Square, label: 'Rectangle' },
  { id: 'circle', icon: Circle, label: 'Circle' },
  { id: 'triangle', icon: Triangle, label: 'Triangle' },
  { id: 'star', icon: Star, label: 'Star' },
  { id: 'fill', icon: PaintBucket, label: 'Fill Bucket' },
  { id: 'stamp', icon: Stamp, label: 'Stickers' },
  { id: 'text', icon: Type, label: 'Text Tool' },
]

export function ToolPanel({ activeTool, onToolChange, onClear }: ToolPanelProps) {
  return (
    <div className="flex flex-col items-center gap-3 p-4 bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-white h-fit sticky top-24 w-full">
      <TooltipProvider delayDuration={0}>
        <div className="flex flex-col gap-2 w-full items-center">
          {TOOLS.map((t) => (
            <Tooltip key={t.id}>
              <TooltipTrigger asChild>
                <motion.div 
                  whileHover={{ scale: 1.1 }} 
                  whileTap={{ scale: 0.9 }}
                  className="w-full flex justify-center"
                >
                  <Button 
                    variant={activeTool === t.id ? 'default' : 'ghost'} 
                    size="icon" 
                    className={cn(
                      "h-12 w-12 rounded-2xl transition-all relative overflow-hidden",
                      activeTool === t.id 
                        ? "bg-indigo-600 shadow-[0_8px_20px_rgba(79,70,229,0.3)] text-white scale-110" 
                        : "hover:bg-indigo-50 text-indigo-900/60"
                    )}
                    onClick={() => onToolChange(t.id)}
                  >
                    <t.icon className="h-5 w-5" />
                    {activeTool === t.id && (
                      <motion.div 
                        layoutId="active-glow"
                        className="absolute inset-0 bg-white/10"
                      />
                    )}
                  </Button>
                </motion.div>
              </TooltipTrigger>
              <TooltipContent side="right" sideOffset={10} className="bg-indigo-950 text-white border-none font-bold rounded-xl px-4 py-2">
                <p>{t.label}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
        
        <div className="h-px bg-indigo-50 w-8 my-2" />
        
        <Tooltip>
          <TooltipTrigger asChild>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-12 w-12 rounded-2xl hover:bg-red-50 text-red-500/60 hover:text-red-600 transition-colors"
                onClick={onClear}
              >
                <Trash2 className="h-5 w-5" />
              </Button>
            </motion.div>
          </TooltipTrigger>
          <TooltipContent side="right" sideOffset={10} className="bg-red-600 text-white border-none font-bold rounded-xl px-4 py-2">
            <p>Clear Canvas</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  )
}
