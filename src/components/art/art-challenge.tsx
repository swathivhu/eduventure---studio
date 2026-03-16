"use client"

import React, { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Sparkles, Loader2, Send, RefreshCw } from "lucide-react"
import { type ArtSparkOutput } from "@/ai/flows/art-spark-flow"

interface ArtChallengeProps {
  onApplyPalette: (colors: string[]) => void
}

export function ArtChallenge({ onApplyPalette }: ArtChallengeProps) {

  const [inspiration, setInspiration] = useState<ArtSparkOutput | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [themeInput, setThemeInput] = useState("")
  const [error, setError] = useState<string | null>(null)

  const getInspiration = async (customTheme?: string) => {

    if (isLoading) return

    setIsLoading(true)
    setError(null)

    try {

      const res = await fetch("/api/art-spark", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          theme: customTheme || themeInput || ""
        })
      })

      if (!res.ok) {
        throw new Error("AI request failed")
      }

      const data: ArtSparkOutput = await res.json()

      setInspiration(data)
      setThemeInput("")

    } catch (e) {

      console.error(e)
      setError("AI mentor is taking a break. Try again.")

    } finally {

      setIsLoading(false)

    }

  }

  return (

    <Card className="rounded-[2.5rem] border-none shadow-xl bg-gradient-to-br from-indigo-600 to-indigo-800 text-white p-6 space-y-5 overflow-hidden relative">

      <div className="relative z-10 space-y-4">

        {/* HEADER */}

        <div className="flex items-center justify-between">

          <h3 className="text-sm font-black flex items-center gap-2 uppercase tracking-widest text-white/90">
            <Sparkles className="h-4 w-4 fill-white" />
            AI Art Mentor
          </h3>

          <Button
            size="sm"
            variant="secondary"
            className="rounded-xl font-bold bg-white/20 text-white hover:bg-white/30 border-none px-4"
            onClick={() => getInspiration()}
            disabled={isLoading}
          >
            {isLoading
              ? <Loader2 className="h-4 w-4 animate-spin" />
              : <RefreshCw className="h-4 w-4" />
            }
          </Button>

        </div>

        {/* INPUT SECTION */}

        {!inspiration && (

          <div className="space-y-3">

            <div className="relative">

              <Input
                placeholder="Target theme? (e.g. Space, Ocean, Robots)"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/40 h-10 rounded-xl focus-visible:ring-white pr-10"
                value={themeInput}
                onChange={(e) => setThemeInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && getInspiration()}
              />

              <button
                onClick={() => getInspiration()}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white"
              >
                <Send className="h-4 w-4" />
              </button>

            </div>

            <p className="text-[10px] text-white/60 italic text-center">
              Type a theme or click the spark button for a creative quest.
            </p>

            {error && (
              <p className="text-xs text-red-200 text-center">{error}</p>
            )}

          </div>

        )}

        {/* AI RESULT */}

        {inspiration && (

          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">

            <div className="space-y-1">

              <div className="flex justify-between items-start gap-2">

                <h4 className="font-black text-lg leading-tight">
                  {inspiration.title}
                </h4>

                <button
                  onClick={() => setInspiration(null)}
                  className="text-[10px] uppercase font-black text-white/40 hover:text-white"
                >
                  Clear
                </button>

              </div>

              <p className="text-xs text-white/80 leading-relaxed italic">
                "{inspiration.description}"
              </p>

            </div>

            {/* CHALLENGE */}

            <div className="bg-white/10 p-4 rounded-2xl border border-white/20">

              <div className="flex justify-between items-center mb-2">

                <span className="text-[10px] font-black uppercase tracking-widest">
                  Active Quest
                </span>

                <Badge className="bg-yellow-400 text-indigo-900 border-none text-[8px] font-black">
                  +100 XP
                </Badge>

              </div>

              <p className="text-xs font-bold">
                {inspiration.challenge}
              </p>

            </div>

            {/* COLOR PALETTE */}

            <div className="flex items-center justify-between gap-2">

              <div className="flex gap-2 items-center">

                <span className="text-[9px] font-black uppercase">
                  Palette:
                </span>

                <div className="flex gap-1">

                  {inspiration.suggestedColors.map((c) => (

                    <div
                      key={c}
                      className="h-5 w-5 rounded-full border border-white/30 shadow-md"
                      style={{ backgroundColor: c }}
                    />

                  ))}

                </div>

              </div>

              <Button
                variant="ghost"
                size="sm"
                className="text-[10px] font-black uppercase text-white/80 h-6 px-2 hover:bg-white/10"
                onClick={() => onApplyPalette(inspiration.suggestedColors)}
              >
                Apply
              </Button>

            </div>

          </div>

        )}

      </div>

      {/* BACKGROUND GLOW */}

      <div className="absolute -bottom-12 -right-12 h-40 w-40 bg-white/10 rounded-full blur-3xl" />

    </Card>

  )

}