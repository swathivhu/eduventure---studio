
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
  orientation?: 'vertical' | 'horizontal'
}

const TOOLS = [
  { id: 'pencil', icon: Pencil, label: 'Pencil' },
  { id: 'brush', icon: Brush, label: 'Brush' },
  { id: 'eraser', icon: Eraser, label: 'Eraser' },
  { id: 'line', icon: Minus, label: 'Line' },
  { id: 'rect', icon: Square, label: 'Rectangle' },
  { id: 'circle', icon: Circle, label: 'Circle' },
  { id: 'triangle', icon: Triangle, label: 'Triangle' },
  { id: 'star', icon: Star, label: 'Star' },
  { id: 'fill', icon: Paintbrush, label: 'Fill' },
  { id: 'stamp', icon: Stamp, label: 'Stickers' },
  { id: 'text', icon: Type, label: 'Text' },
]

export function ToolPanel({ activeTool, onToolChange, onClear, orientation = 'vertical' }: ToolPanelProps) {
  const isVertical = orientation === 'vertical';

  return (
    <div className={cn(
      "flex items-center gap-2 p-3 bg-white z-20 shadow-sm",
      isVertical ? "flex-col border-r h-full w-[72px]" : "flex-row border-b w-full h-16"
    )}>
      <TooltipProvider delayDuration={0}>
        <div className={cn(
          "flex gap-3 items-center",
          isVertical ? "flex-col w-full" : "flex-row h-full"
        )}>
          {TOOLS.map((t) => (
            <Tooltip key={t.id}>
              <TooltipTrigger asChild>
                <motion.div 
                  whileHover={{ scale: 1.1 }} 
                  whileTap={{ scale: 0.9 }}
                >
                  <Button 
                    variant={activeTool === t.id ? 'secondary' : 'ghost'} 
                    size="icon" 
                    className={cn(
                      "h-10 w-10 rounded-xl transition-all duration-300",
                      activeTool === t.id 
                        ? "bg-indigo-50 shadow-sm text-indigo-600 ring-2 ring-indigo-100" 
                        : "hover:bg-indigo-50 text-slate-500 hover:text-indigo-600"
                    )}
                    onClick={() => onToolChange(t.id)}
                  >
                    <t.icon className="h-5 w-5" />
                  </Button>
                </motion.div>
              </TooltipTrigger>
              <TooltipContent side={isVertical ? "right" : "bottom"} sideOffset={10} className="bg-slate-900 text-white border-none font-black rounded-xl px-4 py-2 text-[10px] uppercase tracking-widest shadow-xl">
                <p>{t.label}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
        
        <div className={cn(
          "flex items-center",
          isVertical ? "mt-auto pt-4 border-t w-10 flex-col" : "ml-auto pl-4 border-l h-10 flex-row"
        )}>
          <Tooltip>
            <TooltipTrigger asChild>
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-10 w-10 rounded-xl text-red-400 hover:bg-red-50 hover:text-red-600 transition-all"
                  onClick={onClear}
                >
                  <Trash2 className="h-5 w-5" />
                </Button>
              </motion.div>
            </TooltipTrigger>
            <TooltipContent side={isVertical ? "right" : "bottom"} sideOffset={10} className="bg-red-600 text-white border-none font-black rounded-xl px-4 py-2 text-[10px] uppercase tracking-widest shadow-xl">
              <p>Clear Workspace</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    </div>
  )
}
