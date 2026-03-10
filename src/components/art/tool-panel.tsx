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
  Paintbrush,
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
  { id: 'fill', icon: Paintbrush, label: 'Fill Tool' },
  { id: 'stamp', icon: Stamp, label: 'Stickers' },
  { id: 'text', icon: Type, label: 'Text Tool' },
]

export function ToolPanel({ activeTool, onToolChange, onClear }: ToolPanelProps) {
  return (
    <div className="flex flex-col items-center gap-2 p-3 bg-white border-r h-full w-[70px] z-20">
      <TooltipProvider delayDuration={0}>
        <div className="flex flex-col gap-2 w-full items-center">
          {TOOLS.map((t) => (
            <Tooltip key={t.id}>
              <TooltipTrigger asChild>
                <motion.div 
                  whileHover={{ scale: 1.05 }} 
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    variant={activeTool === t.id ? 'default' : 'ghost'} 
                    size="icon" 
                    className={cn(
                      "h-11 w-11 rounded-xl transition-all",
                      activeTool === t.id 
                        ? "bg-indigo-600 shadow-md text-white" 
                        : "hover:bg-slate-100 text-slate-600"
                    )}
                    onClick={() => onToolChange(t.id)}
                  >
                    <t.icon className="h-5 w-5" />
                  </Button>
                </motion.div>
              </TooltipTrigger>
              <TooltipContent side="right" sideOffset={10} className="bg-slate-900 text-white border-none font-bold rounded-lg px-3 py-1.5 text-xs">
                <p>{t.label}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
        
        <div className="mt-auto pt-4 border-t w-8 flex flex-col items-center">
          <Tooltip>
            <TooltipTrigger asChild>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-11 w-11 rounded-xl text-red-500 hover:bg-red-50 hover:text-red-600"
                  onClick={onClear}
                >
                  <Trash2 className="h-5 w-5" />
                </Button>
              </motion.div>
            </TooltipTrigger>
            <TooltipContent side="right" sideOffset={10} className="bg-red-600 text-white border-none font-bold rounded-lg px-3 py-1.5 text-xs">
              <p>Clear Canvas</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    </div>
  )
}
