"use client"

import React from "react"
import { Card } from "@/components/ui/card"
import { Stamp } from "lucide-react"

const STICKERS = ["🚀", "🧬", "🦕", "⚛️", "🌍", "🏆", "🌟", "📚", "🎨", "🤖", "🍕", "🐶", "🍦", "👽", "🦄"]

interface StickerPanelProps {
  onSelectSticker: (sticker: string) => void
}

export function StickerPanel({ onSelectSticker }: StickerPanelProps) {
  return (
    <Card className="rounded-[2.5rem] border-none shadow-xl bg-white p-5 space-y-4">
      <h3 className="text-sm font-black flex items-center gap-2 uppercase tracking-widest text-orange-600">
        <Stamp className="h-4 w-4" /> Stickers
      </h3>
      <div className="grid grid-cols-3 gap-3">
        {STICKERS.map((emoji, i) => (
          <div 
            key={i} 
            className="h-10 w-10 bg-muted/50 rounded-xl flex items-center justify-center text-xl hover:scale-125 transition-all cursor-pointer hover:bg-orange-50 active:scale-95"
            onClick={() => onSelectSticker(emoji)}
          >
            {emoji}
          </div>
        ))}
      </div>
    </Card>
  )
}
