
"use client"

import React, { useState, useEffect } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Map as MapIcon, 
  Compass, 
  Trophy, 
  Key, 
  Lock, 
  Search, 
  Sparkles, 
  ChevronRight, 
  CheckCircle2,
  Mountain,
  Waves,
  Star,
  PartyPopper,
  ArrowRight
} from "lucide-react"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

const TREASURE_QUESTS = [
  { 
    id: 1, 
    title: "The Red Frontier", 
    clue: "Which planet is known as the 'Red Planet' and home to the tallest volcano in the solar system?", 
    options: ["Venus", "Mars", "Jupiter", "Mercury"],
    answer: "Mars", 
    hint: "Check the 'Space' video in the Learning Hub.", 
    rewardBadge: "Space Pioneer",
    icon: Mountain,
    color: "bg-orange-500"
  },
  { 
    id: 2, 
    title: "Ocean Discovery", 
    clue: "I am the windiest planet in our solar system, appearing deep blue and named after the god of the sea. Who am I?", 
    options: ["Saturn", "Neptune", "Uranus", "Earth"],
    answer: "Neptune", 
    hint: "Search for 'Ice Giants' in the Hub.", 
    rewardBadge: "Ocean Master",
    icon: Waves,
    color: "bg-blue-500"
  },
  { 
    id: 3, 
    title: "Science Secrets", 
    clue: "Which invisible force keeps us grounded on Earth and makes objects fall when dropped?", 
    options: ["Magnetism", "Electricity", "Gravity", "Friction"],
    answer: "Gravity", 
    hint: "Watch the 'Physics' module.", 
    rewardBadge: "Knowledge Hero",
    icon: Star,
    color: "bg-yellow-500"
  },
  { 
    id: 4, 
    title: "Technology Quest", 
    clue: "What is the global system of interconnected computer networks that we use to access websites?", 
    options: ["The Cloud", "Intranet", "The Internet", "Social Media"],
    answer: "The Internet", 
    hint: "Look into the 'Tech' section.", 
    rewardBadge: "Digital Navigator",
    icon: Key,
    color: "bg-purple-500"
  }
]

export default function TreasureHunt() {
  const [completedStages, setCompletedStages] = useState<number[]>([1]) // Stage 1 solved by default for demo
  const [currentStageIndex, setCurrentStageIndex] = useState(1) // Active on Stage 2
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [isAnswering, setIsAnswering] = useState(false)
  const [showCelebration, setShowCelebration] = useState(false)
  const { toast } = useToast()

  const activeQuest = TREASURE_QUESTS[currentStageIndex]
  const isFinished = completedStages.length === TREASURE_QUESTS.length

  const handleSolve = (option: string) => {
    if (isAnswering || completedStages.includes(activeQuest.id)) return
    
    setIsAnswering(true)
    setSelectedOption(option)

    if (option === activeQuest.answer) {
      toast({
        title: "Treasure Found! 💎",
        description: `Correct! You've unlocked the ${activeQuest.rewardBadge} badge.`,
        className: "bg-green-500 text-white rounded-2xl",
      })
      
      setTimeout(() => {
        setCompletedStages(prev => [...prev, activeQuest.id])
        if (currentStageIndex < TREASURE_QUESTS.length - 1) {
          setCurrentStageIndex(prev => prev + 1)
          setSelectedOption(null)
          setIsAnswering(false)
        } else {
          setShowCelebration(true)
        }
      }, 1500)
    } else {
      toast({
        variant: "destructive",
        title: "Locked Tight...",
        description: "That's not quite right. Try searching the Learning Hub for clues!",
        className: "rounded-2xl",
      })
      setTimeout(() => {
        setSelectedOption(null)
        setIsAnswering(false)
      }, 1000)
    }
  }

  if (showCelebration) {
    return (
      <SidebarProvider>
        <div className="flex min-h-screen bg-[#fdf8f1] w-full">
          <AppSidebar />
          <SidebarInset>
            <main className="flex items-center justify-center min-h-screen p-6">
              <Card className="max-w-md w-full rounded-[3rem] border-none shadow-2xl p-10 text-center space-y-8 animate-in zoom-in-95">
                <div className="relative">
                  <div className="absolute inset-0 bg-amber-200 rounded-full blur-3xl animate-pulse scale-150" />
                  <div className="relative h-40 w-40 bg-white rounded-full mx-auto flex items-center justify-center shadow-2xl border-8 border-amber-100">
                    <PartyPopper className="h-24 w-24 text-amber-600 animate-bounce" />
                  </div>
                </div>
                <div className="space-y-4">
                  <h2 className="text-4xl font-black text-[#5d4037]">Grand Treasure Found! 🏆</h2>
                  <p className="text-lg font-bold text-[#8b5a2b] italic">You have conquered the Cosmic Discovery quest!</p>
                </div>
                <div className="bg-amber-50 p-6 rounded-[2.5rem] space-y-4 border border-amber-200">
                  <div className="flex justify-between items-center bg-white p-4 rounded-3xl shadow-md border-t-4 border-amber-500">
                    <Star className="h-6 w-6 text-amber-500 fill-amber-500" />
                    <span className="font-black text-amber-900">+500 TOTAL XP</span>
                  </div>
                  <div className="flex justify-between items-center bg-white p-4 rounded-3xl shadow-md border-t-4 border-purple-500">
                    <Trophy className="h-6 w-6 text-purple-500 fill-purple-500" />
                    <span className="font-black text-purple-900 uppercase text-xs">Knowledge Explorer</span>
                  </div>
                </div>
                <Button 
                  onClick={() => window.location.href = "/"}
                  className="w-full h-16 rounded-[2rem] text-xl font-black bg-[#8b5a2b] hover:bg-[#5d4037] shadow-2xl shadow-amber-200 gap-3"
                >
                  Back to Dashboard <ArrowRight className="h-6 w-6" />
                </Button>
              </Card>
            </main>
          </SidebarInset>
        </div>
      </SidebarProvider>
    )
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-[#fdf8f1] w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-bold text-[#8b5a2b] flex items-center gap-2">
                <MapIcon className="h-6 w-6" /> Knowledge Treasure Hunt
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-amber-100 text-amber-800 px-3 py-1.5 rounded-full font-bold border border-amber-200 shadow-sm">
                <Compass className="h-4 w-4 animate-spin-slow" />
                <span className="text-xs uppercase">Master Navigator</span>
              </div>
            </div>
          </header>

          <main className="p-6 md:p-10 max-w-7xl mx-auto space-y-12 w-full">
            <section className="text-center space-y-4 relative py-8">
              <Badge variant="outline" className="border-[#8b5a2b] text-[#8b5a2b] px-6 py-2 rounded-full font-black uppercase tracking-widest text-xs">
                Season 1: Cosmic Discovery
              </Badge>
              <h2 className="text-4xl md:text-6xl font-black text-[#5d4037] font-headline tracking-tight leading-none">
                Follow the Clues. <span className="text-[#d35400] italic">Discover Knowledge!</span> 🗺️
              </h2>
              <p className="text-[#795548] text-xl max-w-2xl mx-auto font-medium">
                Solve the riddles of the universe. Every answer found is a piece of the grand treasure.
              </p>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-3 space-y-10">
                {/* Map Path UI */}
                <Card className="rounded-[3rem] border-4 border-[#d7ccc8] shadow-2xl bg-[#fffcf5] overflow-hidden p-10 relative">
                  <div className="flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
                    {/* SVG Connector (Desktop) */}
                    <div className="absolute top-10 left-0 w-full h-1 border-b-4 border-dashed border-[#d7ccc8] -z-10 hidden md:block" />

                    {TREASURE_QUESTS.map((step, idx) => {
                      const isSolved = completedStages.includes(step.id)
                      const isActive = step.id === activeQuest.id && !isSolved
                      const isLocked = !isSolved && !isActive

                      return (
                        <div key={step.id} className="flex flex-col items-center gap-3">
                          <div 
                            className={cn(
                              "h-20 w-20 rounded-full flex items-center justify-center border-4 transition-all duration-500 shadow-xl",
                              isSolved ? "bg-green-500 border-green-200 scale-110" :
                              isActive ? "bg-[#d35400] border-orange-200 animate-pulse" :
                              "bg-[#d7ccc8] border-white/50 grayscale"
                            )}
                          >
                            {isSolved ? <CheckCircle2 className="h-10 w-10 text-white" /> : 
                             isLocked ? <Lock className="h-8 w-8 text-white/50" /> :
                             <step.icon className="h-10 w-10 text-white" />}
                          </div>
                          <div className="text-center">
                            <p className={cn("text-[10px] font-black uppercase tracking-widest", isLocked ? "text-muted-foreground" : "text-[#5d4037]")}>Stage {step.id}</p>
                            <h4 className={cn("text-xs font-bold", isLocked ? "text-muted-foreground" : "text-[#8b5a2b]")}>{step.title}</h4>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </Card>

                {/* Active Riddle Section */}
                {!isFinished ? (
                  <Card className="rounded-[3rem] border-none shadow-2xl bg-white overflow-hidden adventure-card-hover">
                    <div className="grid grid-cols-1 md:grid-cols-3">
                      <div className="bg-[#5d4037] p-10 flex flex-col items-center justify-center text-center space-y-6">
                        <div className="h-24 w-24 bg-white/10 rounded-3xl flex items-center justify-center border-2 border-white/20 backdrop-blur-md">
                          <activeQuest.icon className="h-12 w-12 text-white" />
                        </div>
                        <Badge className="bg-[#d35400] text-white border-none font-black uppercase text-[10px] tracking-widest px-4 py-1">Active Riddle</Badge>
                      </div>
                      <div className="md:col-span-2 p-10 md:p-14 space-y-8">
                        <div className="space-y-4">
                          <h3 className="text-3xl font-black text-[#5d4037]">{activeQuest.title}</h3>
                          <p className="text-2xl font-medium text-[#795548] leading-relaxed italic">
                            "{activeQuest.clue}"
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {activeQuest.options.map((opt) => {
                            const isSelected = selectedOption === opt
                            const isCorrect = isAnswering && opt === activeQuest.answer
                            const isWrong = isAnswering && isSelected && opt !== activeQuest.answer

                            return (
                              <button
                                key={opt}
                                disabled={isAnswering}
                                onClick={() => handleSolve(opt)}
                                className={cn(
                                  "h-16 rounded-2xl border-4 text-lg font-black transition-all flex items-center justify-center gap-3 px-6",
                                  !isAnswering && "border-amber-100 bg-amber-50/30 hover:border-[#d35400] hover:bg-[#d35400]/5 hover:-translate-y-1",
                                  isCorrect && "bg-green-100 border-green-500 text-green-700 shadow-lg shadow-green-100",
                                  isWrong && "bg-red-100 border-red-500 text-red-700 shadow-lg shadow-red-100",
                                  isAnswering && !isCorrect && !isWrong && "opacity-50 border-transparent bg-muted grayscale"
                                )}
                              >
                                {opt}
                              </button>
                            )
                          })}
                        </div>

                        <div className="flex items-start gap-4 p-5 bg-amber-50 rounded-3xl border border-amber-100">
                          <Search className="h-6 w-6 text-[#d35400] shrink-0 mt-0.5" />
                          <div className="space-y-1">
                            <span className="uppercase text-[10px] font-black tracking-widest text-[#d35400] block">Navigator's Hint:</span>
                            <p className="text-sm font-bold text-[#8b5a2b] leading-snug">{activeQuest.hint}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ) : (
                  <Card className="rounded-[3rem] p-20 text-center space-y-6 bg-white border-none shadow-xl">
                    <Trophy className="h-20 w-20 text-amber-500 mx-auto" />
                    <h3 className="text-3xl font-black">All Treasures Found!</h3>
                    <Button onClick={() => setShowCelebration(true)} className="rounded-2xl h-14 px-10 font-black text-lg">Claim Rewards</Button>
                  </Card>
                )}
              </div>

              <div className="space-y-8">
                {/* Logbook / Progress */}
                <Card className="rounded-[2.5rem] border-none shadow-xl bg-[#5d4037] text-white p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-black flex items-center gap-2">
                      <Compass className="h-6 w-6" /> Explorer Log
                    </h3>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between text-xs font-black uppercase tracking-widest opacity-80">
                      <span>Treasures Found</span>
                      <span>{completedStages.length} / {TREASURE_QUESTS.length}</span>
                    </div>
                    <Progress value={(completedStages.length / TREASURE_QUESTS.length) * 100} className="h-4 bg-white/10" />
                    <div className="pt-4 space-y-3">
                      <div className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl">
                        <div className="h-8 w-8 bg-amber-500 rounded-lg flex items-center justify-center text-white">
                          <Star className="h-5 w-5 fill-white" />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs font-bold">Current XP</p>
                          <p className="text-lg font-black text-amber-400">{completedStages.length * 100} XP</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Reward Shelf */}
                <Card className="rounded-[2.5rem] border-none shadow-xl bg-white p-8">
                  <h3 className="text-xl font-black flex items-center gap-2 mb-8 text-[#5d4037]">
                    <Trophy className="h-6 w-6 text-amber-500" /> Reward Shelf
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {TREASURE_QUESTS.map((q) => {
                      const isCollected = completedStages.includes(q.id)
                      return (
                        <div key={q.id} className="flex flex-col items-center gap-2 text-center group">
                          <div 
                            className={cn(
                              "h-16 w-16 rounded-2xl flex items-center justify-center border-2 transition-all",
                              isCollected ? "bg-amber-100 border-amber-200 text-amber-600 shadow-md group-hover:scale-110" : "bg-muted border-dashed border-muted-foreground/20 opacity-40"
                            )}
                          >
                            {isCollected ? <q.icon className="h-8 w-8" /> : <Lock className="h-6 w-6" />}
                          </div>
                          <p className="text-[9px] font-black uppercase leading-tight text-[#8b5a2b]">
                            {isCollected ? q.rewardBadge : "Locked"}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </Card>
              </div>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
