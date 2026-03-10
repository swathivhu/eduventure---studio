
"use client"

import React from "react"
import { cn } from "@/lib/utils"

const COLORS = [
  "#000000", "#ffffff", "#ef4444", "#f97316", "#f59e0b", 
  "#10b981", "#06b6d4", "#3b82f6", "#6366f1", "#8b5cf6", "#ec4899"
]

const SIZES = [2, 5, 10, 20, 40]

interface ColorPaletteProps {
  currentColor: string
  currentSize: number
  onColorChange: (color: string) => void
  onSizeChange: (size: number) => void
}

export function ColorPalette({ currentColor, currentSize, onColorChange, onSizeChange }: ColorPaletteProps) {
  return (
    <div className="flex flex-wrap items-center justify-between w-full h-12">
      <div className="flex gap-2.5">
        {COLORS.map((c) => (
          <button
            key={c}
            onClick={() => onColorChange(c)}
            className={cn(
              "h-7 w-7 rounded-full border-2 transition-all hover:scale-125 hover:shadow-lg",
              currentColor === c ? "border-indigo-600 scale-125 shadow-md ring-2 ring-indigo-100" : "border-white shadow-sm"
            )}
            style={{ backgroundColor: c }}
          />
        ))}
      </div>
      
      <div className="h-6 w-px bg-slate-200 mx-6" />

      <div className="flex items-center gap-6">
        <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest hidden sm:inline">Brush Weight</span>
        <div className="flex items-center gap-4">
          {SIZES.map((s) => (
            <button
              key={s}
              onClick={() => onSizeChange(s)}
              className={cn(
                "rounded-full transition-all hover:bg-indigo-50 border-2",
                currentSize === s ? "bg-indigo-600 border-indigo-100 shadow-md scale-110" : "bg-slate-100 border-transparent"
              )}
              style={{ width: `${12 + s/4}px`, height: `${12 + s/4}px` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
