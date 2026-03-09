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
    <div className="bg-white p-4 rounded-[2.5rem] shadow-lg flex flex-wrap items-center justify-between border-none w-full">
      <div className="flex gap-2">
        {COLORS.map((c) => (
          <button
            key={c}
            onClick={() => onColorChange(c)}
            className={cn(
              "h-8 w-8 rounded-full border-2 transition-transform hover:scale-125",
              currentColor === c ? "border-indigo-600 scale-125 shadow-md" : "border-white"
            )}
            style={{ backgroundColor: c }}
          />
        ))}
      </div>
      <div className="flex items-center gap-6">
        <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Brush Size</span>
        <div className="flex items-center gap-3">
          {SIZES.map((s) => (
            <button
              key={s}
              onClick={() => onSizeChange(s)}
              className={cn(
                "rounded-full transition-all hover:bg-indigo-100",
                currentSize === s ? "bg-indigo-200 ring-4 ring-indigo-50" : "bg-muted"
              )}
              style={{ width: `${10 + s/3}px`, height: `${10 + s/3}px` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
