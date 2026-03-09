"use client"

import React, { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Loader2, Star, Zap, ChevronRight } from "lucide-react"
import { type ArtSparkOutput } from "@/ai/flows/art-spark-flow"

interface ArtChallengeProps {
  onApplyPalette: (colors: string[]) => void
}

export function ArtChallenge({ onApplyPalette }: ArtChallengeProps) {
  const [inspiration, setInspiration] = useState<ArtSparkOutput | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const getInspiration = async () => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/art-spark', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ theme: '' })
      })
      const data = await res.json()
      setInspiration(data)
    } catch (e) {
      console.error(e)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="rounded-[2.5rem] border-none shadow-xl bg-gradient-to-br from-indigo-600 to-indigo-800 text-white p-6 space-y-5 overflow-hidden relative">
      <div className="relative z-10 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black flex items-center gap-2 uppercase tracking-widest text-white/90">
            <Sparkles className="h-4 w-4 fill-white" /> AI Mentor
          </h3>
          <Button 
            size="sm" 
            variant="secondary" 
            className="rounded-xl font-bold bg-white/20 text-white hover:bg-white/30 border-none"
            onClick={getInspiration}
            disabled={isLoading}
          >
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Spark Idea"}
          </Button>
        </div>

        {inspiration ? (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
            <div className="space-y-1">
              <h4 className="font-black text-lg leading-tight">{inspiration.title}</h4>
              <p className="text-xs text-white/80 leading-relaxed italic">"{inspiration.description}"</p>
            </div>
            
            <div className="bg-white/10 p-4 rounded-2xl border border-white/20">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-black uppercase tracking-widest">Active Quest</span>
                <Badge className="bg-yellow-400 text-indigo-900 border-none text-[8px] font-black">+100 XP</Badge>
              </div>
              <p className="text-xs font-bold">{inspiration.challenge}</p>
            </div>

            <div className="flex gap-2 items-center">
              <span className="text-[9px] font-black uppercase">Palette:</span>
              {inspiration.suggestedColors.map(c => (
                <div key={c} className="h-4 w-4 rounded-full border border-white/20 shadow-sm" style={{ backgroundColor: c }} />
              ))}
            </div>
          </div>
        ) : (
          <div className="py-4 text-center">
            <p className="text-sm font-medium text-white/70 italic">Need a creative spark? Ask the AI Mentor for a drawing mission!</p>
          </div>
        )}
      </div>
      <div className="absolute -bottom-12 -right-12 h-40 w-40 bg-white/10 rounded-full blur-3xl" />
    </Card>
  )
}
