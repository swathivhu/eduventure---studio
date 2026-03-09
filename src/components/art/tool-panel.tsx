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
  Trash2
} from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

interface ToolPanelProps {
  activeTool: string
  onToolChange: (tool: any) => void
  onClear: () => void
}

const TOOLS = [
  { id: 'pencil', icon: Pencil, label: 'Pencil' },
  { id: 'brush', icon: Brush, label: 'Brush' },
  { id: 'eraser', icon: Eraser, label: 'Eraser' },
  { id: 'rect', icon: Square, label: 'Rectangle' },
  { id: 'circle', icon: Circle, label: 'Circle' },
  { id: 'triangle', icon: Triangle, label: 'Triangle' },
  { id: 'star', icon: Star, label: 'Star' },
  { id: 'stamp', icon: Stamp, label: 'Sticker Stamp' },
]

export function ToolPanel({ activeTool, onToolChange, onClear }: ToolPanelProps) {
  return (
    <div className="flex lg:flex-col gap-3 p-3 bg-white rounded-[2rem] shadow-xl border-none h-fit">
      <TooltipProvider>
        {TOOLS.map((t) => (
          <Tooltip key={t.id}>
            <TooltipTrigger asChild>
              <Button 
                variant={activeTool === t.id ? 'default' : 'ghost'} 
                size="icon" 
                className={cn(
                  "h-12 w-12 rounded-2xl transition-all",
                  activeTool === t.id ? "bg-indigo-600 scale-110 shadow-lg text-white" : "hover:bg-indigo-50"
                )}
                onClick={() => onToolChange(t.id)}
              >
                <t.icon className="h-6 w-6" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p className="font-bold">{t.label}</p>
            </TooltipContent>
          </Tooltip>
        ))}
        <div className="h-px bg-muted w-full my-1 hidden lg:block" />
        <Tooltip>
          <TooltipTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-12 w-12 rounded-2xl hover:bg-red-50 text-red-500"
              onClick={onClear}
            >
              <Trash2 className="h-6 w-6" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="right">
            <p className="font-bold text-red-500">Clear Canvas</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  )
}
