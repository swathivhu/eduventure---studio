"use client"

import React, { useState } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Map as MapIcon, 
  Compass, 
  Anchor, 
  Trophy, 
  Key, 
  Lock, 
  Search, 
  Sparkles, 
  ChevronRight, 
  Skull,
  Waves,
  Mountain,
  Palmtree,
  CheckCircle2
} from "lucide-react"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"

const questSteps = [
  { 
    id: 1, 
    title: "The Red Frontier", 
    clue: "I am known as the 'Red Planet' and home to Olympus Mons, the tallest volcano in the solar system. Who am I?", 
    answer: "Mars", 
    hint: "Check the 'Deep Space' video in the Learning Hub.", 
    status: "solved", 
    reward: "Mars Explorer",
    icon: Mountain,
    color: "bg-orange-500"
  },
  { 
    id: 2, 
    title: "The Moon King", 
    clue: "I am a gas giant and recently regained my crown for having the most moons (over 95!). Which planet am I?", 
    answer: "Jupiter", 
    hint: "Look for the 'Giant of the Sky' lesson.", 
    status: "active", 
    reward: "Storm Chaser",
    icon: Sparkles,
    color: "bg-purple-500"
  },
  { 
    id: 3, 
    title: "Deep Blue Mystery", 
    clue: "I am the windiest planet in our solar system, appearing deep blue and named after the god of the sea.", 
    answer: "Neptune", 
    hint: "Search the 'Ice Giants' module.", 
    status: "locked", 
    reward: "Ocean Master",
    icon: Waves,
    color: "bg-blue-500"
  },
  { 
    id: 4, 
    title: "The Ring Bearer", 
    clue: "My rings are made of ice and rock, and I could float in a giant bathtub because I'm so light!", 
    answer: "Saturn", 
    hint: "Explore 'Rings and Moons' in the Hub.", 
    status: "locked", 
    reward: "Ring Specialist",
    icon: Palmtree,
    color: "bg-yellow-500"
  }
]

export default function TreasureHunt() {
  const [guess, setGuess] = useState("")
  const [activeStep, setActiveStep] = useState(questSteps[1]) // Starting with the active one
  const { toast } = useToast()

  const handleSolve = () => {
    if (guess.toLowerCase().trim() === activeStep.answer.toLowerCase()) {
      toast({
        title: "Treasure Found! 💎",
        description: `Correct! You've unlocked the ${activeStep.reward} badge.`,
      })
      setGuess("")
    } else {
      toast({
        variant: "destructive",
        title: "Locked Tight...",
        description: "That's not quite right. Try searching the Learning Hub for clues!",
      })
    }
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
              <div className="flex items-center gap-2 bg-amber-100 text-amber-800 px-3 py-1.5 rounded-full font-bold border border-amber-200">
                <Compass className="h-4 w-4 animate-spin-slow" />
                <span className="text-xs uppercase">Master Navigator</span>
              </div>
            </div>
          </header>

          <main className="p-6 md:p-10 max-w-6xl mx-auto space-y-12 w-full">
            {/* 1. Hero / Adventure Intro */}
            <section className="text-center space-y-4 relative py-8">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 opacity-10">
                <Skull className="h-32 w-32" />
              </div>
              <Badge variant="outline" className="border-[#8b5a2b] text-[#8b5a2b] px-6 py-2 rounded-full font-black uppercase tracking-widest text-xs">
                Season 1: Cosmic Discovery
              </Badge>
              <h2 className="text-4xl md:text-6xl font-black text-[#5d4037] font-headline tracking-tight">
                Follow the Clues. <span className="text-[#d35400] italic">Discover the Knowledge!</span> 🗺️
              </h2>
              <p className="text-[#795548] text-xl max-w-2xl mx-auto font-medium">
                Solve riddles by exploring our lessons. Every answer found is a treasure earned.
              </p>
            </section>

            {/* 2. Map Progress Overview */}
            <section className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-3 space-y-8">
                {/* Visual Map Path */}
                <Card className="rounded-[2.5rem] border-4 border-[#d7ccc8] shadow-2xl bg-[#fffcf5] overflow-hidden p-8">
                  <div className="flex flex-col md:flex-row justify-between items-center gap-8 relative">
                    {/* SVG Connector Path (Desktop) */}
                    <svg className="absolute top-1/2 left-0 w-full h-2 hidden md:block -translate-y-1/2 z-0" style={{ strokeDasharray: "10 10" }}>
                      <line x1="0" y1="0" x2="100%" y2="0" stroke="#d7ccc8" strokeWidth="4" />
                    </svg>

                    {questSteps.map((step, idx) => (
                      <div key={step.id} className="relative z-10 flex flex-col items-center gap-4">
                        <div 
                          className={`h-20 w-20 rounded-full flex items-center justify-center border-4 transition-all duration-500 ${
                            step.status === 'solved' ? 'bg-green-500 border-green-200 shadow-lg shadow-green-100 scale-110' :
                            step.status === 'active' ? 'bg-[#d35400] border-orange-200 animate-pulse shadow-xl' :
                            'bg-[#d7ccc8] border-gray-100 grayscale'
                          }`}
                        >
                          {step.status === 'solved' ? (
                            <CheckCircle2 className="h-10 w-10 text-white" />
                          ) : step.status === 'active' ? (
                            <step.icon className="h-10 w-10 text-white" />
                          ) : (
                            <Lock className="h-8 w-8 text-white/50" />
                          )}
                        </div>
                        <div className="text-center">
                          <p className={`text-xs font-black uppercase tracking-widest ${step.status === 'locked' ? 'text-muted-foreground' : 'text-[#5d4037]'}`}>
                            Step {step.id}
                          </p>
                          <h4 className={`font-bold text-sm ${step.status === 'locked' ? 'text-muted-foreground' : 'text-[#8b5a2b]'}`}>
                            {step.title}
                          </h4>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Active Riddle Card */}
                <Card className="rounded-[2.5rem] border-none shadow-2xl bg-white overflow-hidden adventure-card-hover">
                  <div className="grid grid-cols-1 md:grid-cols-3">
                    <div className="relative h-64 md:h-auto bg-[#5d4037] flex items-center justify-center p-8">
                      <div className="absolute inset-0 opacity-10">
                        <Image src="https://picsum.photos/seed/texture/800/800" fill alt="Texture" className="object-cover" />
                      </div>
                      <div className="relative text-center space-y-4">
                        <div className="h-24 w-24 bg-white/20 rounded-3xl backdrop-blur-md mx-auto flex items-center justify-center border-2 border-white/30">
                          <Key className="h-12 w-12 text-white animate-float" />
                        </div>
                        <Badge className="bg-[#d35400] text-white border-none font-black text-xs">CURRENT RIDDLE</Badge>
                      </div>
                    </div>
                    <div className="md:col-span-2 p-8 md:p-12 space-y-8">
                      <div className="space-y-4">
                        <h3 className="text-3xl font-black text-[#5d4037]">{activeStep.title}</h3>
                        <p className="text-xl font-medium text-[#795548] leading-relaxed italic">
                          "{activeStep.clue}"
                        </p>
                      </div>

                      <div className="space-y-6">
                        <div className="relative">
                          <Input 
                            placeholder="Enter the secret answer..." 
                            value={guess}
                            onChange={(e) => setGuess(e.target.value)}
                            className="h-16 rounded-2xl border-4 border-[#d7ccc8] bg-amber-50/30 text-xl font-bold px-6 focus-visible:ring-[#d35400] transition-all"
                          />
                          <Button 
                            onClick={handleSolve}
                            className="absolute right-2 top-2 bottom-2 bg-[#d35400] hover:bg-[#a04000] rounded-xl px-8 font-black text-lg shadow-lg"
                          >
                            SOLVE
                          </Button>
                        </div>

                        <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                          <Search className="h-5 w-5 text-[#d35400] shrink-0 mt-0.5" />
                          <p className="text-sm font-bold text-[#8b5a2b]">
                            <span className="uppercase text-[10px] tracking-widest block mb-1 text-[#d35400]">Navigator's Hint:</span>
                            {activeStep.hint}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* 3. Progress & Rewards Sidebar */}
              <div className="space-y-8">
                {/* Stats Card */}
                <Card className="rounded-[2rem] border-none shadow-xl bg-[#5d4037] text-white p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-black flex items-center gap-2">
                      <Anchor className="h-6 w-6" /> Logbook
                    </h3>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm font-bold">
                      <span>Treasures Found</span>
                      <span>1 / 4</span>
                    </div>
                    <Progress value={25} className="h-4 bg-white/10" />
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="bg-white/10 p-4 rounded-2xl text-center">
                        <div className="text-2xl font-black">250</div>
                        <div className="text-[10px] uppercase font-bold opacity-60">Quest XP</div>
                      </div>
                      <div className="bg-white/10 p-4 rounded-2xl text-center">
                        <div className="text-2xl font-black">#12</div>
                        <div className="text-[10px] uppercase font-bold opacity-60">Rank</div>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Rewards Shelf */}
                <Card className="rounded-[2rem] border-none shadow-xl bg-white p-8">
                  <h3 className="text-xl font-black flex items-center gap-2 mb-6 text-[#5d4037]">
                    <Trophy className="h-6 w-6 text-yellow-500" /> Reward Shelf
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {questSteps.map((step) => (
                      <div key={step.id} className="group relative flex flex-col items-center">
                        <div className={`h-20 w-20 rounded-2xl flex items-center justify-center mb-2 transition-all duration-500 ${
                          step.status === 'solved' ? 'bg-amber-100 text-amber-600 border-2 border-amber-200' : 'bg-muted text-muted-foreground border-2 border-dashed opacity-40'
                        }`}>
                          {step.status === 'solved' ? <step.icon className="h-10 w-10" /> : <Lock className="h-8 w-8" />}
                        </div>
                        <p className="text-[10px] font-black uppercase text-center text-[#8b5a2b]">
                          {step.status === 'solved' ? step.reward : 'Locked'}
                        </p>
                      </div>
                    ))}
                  </div>
                  <Button variant="ghost" className="w-full mt-8 rounded-xl font-bold text-[#d35400] gap-2 hover:bg-amber-50">
                    See All Badges <ChevronRight className="h-4 w-4" />
                  </Button>
                </Card>
              </div>
            </section>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
