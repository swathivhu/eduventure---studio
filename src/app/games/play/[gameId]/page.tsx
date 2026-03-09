
"use client"

import React, { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  Trophy, 
  Zap, 
  Star, 
  Timer,
  PartyPopper,
  ChevronRight,
  Brain,
  RotateCcw,
  CheckCircle2
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

// --- Game Logic Components ---

const PlanetMatch = ({ onComplete }: { onComplete: (score: number) => void }) => {
  const planets = [
    { id: 'p1', name: 'Mercury', icon: '🌑' },
    { id: 'p2', name: 'Venus', icon: '🌕' },
    { id: 'p3', name: 'Earth', icon: '🌍' },
    { id: 'p4', name: 'Mars', icon: '🔴' },
    { id: 'p5', name: 'Jupiter', icon: '🟠' },
  ]
  const [selectedPlanet, setSelectedPlanet] = useState<string | null>(null)
  const [matches, setMatches] = useState<Record<string, string>>({})
  const { toast } = useToast()

  const handlePlanetClick = (id: string) => {
    if (Object.values(matches).includes(id)) return
    setSelectedPlanet(id)
  }

  const handleMatch = (planetName: string) => {
    if (!selectedPlanet) return
    const planet = planets.find(p => p.id === selectedPlanet)
    if (planet?.name === planetName) {
      setMatches(prev => ({ ...prev, [planetName]: selectedPlanet! }))
      setSelectedPlanet(null)
      toast({
        title: "Correct Match! 🚀",
        description: "+5 XP",
        className: "bg-green-500 text-white rounded-2xl",
      })
      if (Object.keys(matches).length + 1 === planets.length) {
        onComplete(100)
      }
    } else {
      toast({
        variant: "destructive",
        title: "Try again!",
        description: "That's not the right spot.",
        className: "rounded-2xl",
      })
    }
  }

  return (
    <div className="space-y-12">
      <div className="flex flex-wrap justify-center gap-6">
        {planets.map(p => (
          <button
            key={p.id}
            onClick={() => handlePlanetClick(p.id)}
            disabled={Object.values(matches).includes(p.id)}
            className={cn(
              "h-24 w-24 rounded-3xl flex items-center justify-center text-4xl shadow-xl transition-all",
              selectedPlanet === p.id ? "bg-primary text-white scale-110 ring-4 ring-primary/20" : "bg-white",
              Object.values(matches).includes(p.id) ? "opacity-0 scale-0" : "hover:scale-105"
            )}
          >
            {p.icon}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {planets.map(p => (
          <div
            key={p.name}
            onClick={() => handleMatch(p.name)}
            className={cn(
              "h-32 rounded-[2rem] border-4 border-dashed flex flex-col items-center justify-center p-4 transition-all cursor-pointer",
              matches[p.name] ? "border-green-500 bg-green-50" : "border-muted hover:border-primary bg-white/50"
            )}
          >
            {matches[p.name] ? (
              <div className="text-center animate-in zoom-in">
                <span className="text-4xl block mb-2">{planets.find(pl => pl.id === matches[p.name])?.icon}</span>
                <span className="font-black text-sm text-green-700">{p.name}</span>
              </div>
            ) : (
              <span className="font-black text-muted-foreground uppercase tracking-widest text-xs">{p.name}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

const WordBuilder = ({ onComplete }: { onComplete: (score: number) => void }) => {
  const targetWord = "PHOTOSYNTHESIS"
  const [letters, setLetters] = useState(targetWord.split('').sort(() => Math.random() - 0.5))
  const [guess, setGuess] = useState<string[]>([])
  const { toast } = useToast()

  const handleLetterClick = (letter: string, idx: number) => {
    setGuess(prev => [...prev, letter])
    setLetters(prev => prev.filter((_, i) => i !== idx))
  }

  const handleRemoveLetter = (letter: string, idx: number) => {
    setLetters(prev => [...prev, letter])
    setGuess(prev => prev.filter((_, i) => i !== idx))
  }

  useEffect(() => {
    if (guess.join('') === targetWord) {
      toast({
        title: "Genius! 🧠",
        description: "Plants use photosynthesis to make food.",
        className: "bg-green-500 text-white rounded-2xl",
      })
      onComplete(100)
    }
  }, [guess])

  return (
    <div className="space-y-12">
      <div className="flex flex-wrap justify-center gap-3 min-h-[4rem]">
        {guess.map((l, i) => (
          <button
            key={i}
            onClick={() => handleRemoveLetter(l, i)}
            className="h-12 w-12 bg-primary text-white rounded-xl font-black text-xl shadow-lg animate-in zoom-in"
          >
            {l}
          </button>
        ))}
        {Array.from({ length: targetWord.length - guess.length }).map((_, i) => (
          <div key={i} className="h-12 w-12 border-b-4 border-muted rounded-xl bg-white/30" />
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        {letters.map((l, i) => (
          <button
            key={i}
            onClick={() => handleLetterClick(l, i)}
            className="h-12 w-12 bg-white hover:bg-muted rounded-xl font-black text-xl shadow-md transition-all active:scale-90"
          >
            {l}
          </button>
        ))}
      </div>
    </div>
  )
}

const MathPuzzle = ({ onComplete }: { onComplete: (score: number) => void }) => {
  const [question, setQuestion] = useState({ q: "12 × 3", a: 36, options: [24, 36, 30, 18] })
  const [step, setStep] = useState(0)
  const { toast } = useToast()

  const nextQuestion = () => {
    if (step >= 2) {
      onComplete(100)
      return
    }
    setStep(prev => prev + 1)
    setQuestion({ q: "15 + 27", a: 42, options: [32, 42, 52, 44] })
  }

  const handleAnswer = (ans: number) => {
    if (ans === question.a) {
      toast({ title: "Correct!", className: "bg-green-500 text-white rounded-2xl" })
      nextQuestion()
    } else {
      toast({ variant: "destructive", title: "Incorrect!", className: "rounded-2xl" })
    }
  }

  return (
    <div className="space-y-12 text-center">
      <div className="h-32 w-full bg-white rounded-[3rem] shadow-xl flex items-center justify-center">
        <span className="text-5xl font-black text-primary">{question.q} = ?</span>
      </div>
      <div className="grid grid-cols-2 gap-6">
        {question.options.map(opt => (
          <button
            key={opt}
            onClick={() => handleAnswer(opt)}
            className="h-20 bg-white hover:bg-primary hover:text-white rounded-[2rem] font-black text-2xl shadow-lg transition-all active:scale-95"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}

const MemoryMatch = ({ onComplete }: { onComplete: (score: number) => void }) => {
  const items = [
    { icon: '🚀', pair: 'Rocket' },
    { icon: '🌍', pair: 'Earth' },
    { icon: '🔬', pair: 'Science' },
    { icon: '🧠', pair: 'Brain' },
  ]
  const [cards, setCards] = useState(() => 
    [...items, ...items].sort(() => Math.random() - 0.5).map((it, i) => ({ ...it, id: i, flipped: false, matched: false }))
  )
  const [selected, setSelected] = useState<number[]>([])

  const handleCardClick = (id: number) => {
    if (selected.length === 2 || cards[id].flipped || cards[id].matched) return
    
    const newCards = [...cards]
    newCards[id].flipped = true
    setCards(newCards)
    setSelected(prev => [...prev, id])
  }

  useEffect(() => {
    if (selected.length === 2) {
      const [id1, id2] = selected
      if (cards[id1].icon === cards[id2].icon) {
        const newCards = [...cards]
        newCards[id1].matched = true
        newCards[id2].matched = true
        setCards(newCards)
        setSelected([])
        if (newCards.every(c => c.matched)) onComplete(100)
      } else {
        setTimeout(() => {
          const newCards = [...cards]
          newCards[id1].flipped = false
          newCards[id2].flipped = false
          setCards(newCards)
          setSelected([])
        }, 1000)
      }
    }
  }, [selected])

  return (
    <div className="grid grid-cols-4 gap-4 max-w-md mx-auto">
      {cards.map(c => (
        <button
          key={c.id}
          onClick={() => handleCardClick(c.id)}
          className={cn(
            "h-24 rounded-2xl text-4xl flex items-center justify-center transition-all shadow-lg transform-gpu preserve-3d",
            c.flipped || c.matched ? "bg-white rotate-y-0" : "bg-primary rotate-y-180"
          )}
        >
          {(c.flipped || c.matched) ? c.icon : '❓'}
        </button>
      ))}
    </div>
  )
}

// --- Main Page Component ---

export default function GamePlayer() {
  const { gameId } = useParams()
  const router = useRouter()
  const [isFinished, setIsFinished] = useState(false)
  const [score, setScore] = useState(0)

  const handleGameComplete = (finalScore: number) => {
    setScore(finalScore)
    setIsFinished(true)
  }

  const renderGame = () => {
    switch (gameId) {
      case 'planet-match': return <PlanetMatch onComplete={handleGameComplete} />
      case 'word-builder': return <WordBuilder onComplete={handleGameComplete} />
      case 'math-puzzle': return <MathPuzzle onComplete={handleGameComplete} />
      case 'memory-challenge': return <MemoryMatch onComplete={handleGameComplete} />
      default: return <div>Game not found</div>
    }
  }

  if (isFinished) {
    return (
      <SidebarProvider>
        <div className="flex min-h-screen bg-background w-full">
          <AppSidebar />
          <SidebarInset>
            <main className="flex items-center justify-center min-h-[calc(100vh-4rem)] p-6">
              <Card className="max-w-md w-full rounded-[3rem] border-none shadow-2xl p-8 text-center space-y-8 animate-in zoom-in-95">
                <PartyPopper className="h-20 w-20 text-primary mx-auto animate-bounce" />
                <h2 className="text-4xl font-black">Game Complete! 🎉</h2>
                <div className="bg-muted/30 p-6 rounded-[2rem] space-y-4">
                  <span className="text-3xl font-black text-primary">Score: {score}%</span>
                  <div className="flex justify-between items-center bg-white p-4 rounded-3xl shadow-md border-t-4 border-yellow-500">
                    <Zap className="h-6 w-6 text-yellow-500" />
                    <span className="font-black">+250 XP EARNED</span>
                  </div>
                  <div className="flex justify-between items-center bg-white p-4 rounded-3xl shadow-md border-t-4 border-accent">
                    <Star className="h-6 w-6 text-accent" />
                    <span className="font-black text-xs">NEW BADGE: PUZZLE MASTER</span>
                  </div>
                </div>
                <Button 
                  onClick={() => router.push("/games")}
                  className="w-full h-14 rounded-2xl text-lg font-black shadow-xl"
                >
                  Return to Arena <ChevronRight className="h-5 w-5" />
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
      <div className="flex min-h-screen bg-[#f0f9ff] w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-full">
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <h1 className="text-xl font-bold text-primary capitalize">
                {gameId?.toString().replace('-', ' ')}
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Badge className="bg-white/50 font-black border-primary/20 text-primary uppercase text-[10px] tracking-widest px-4 py-1.5 rounded-full">
                Interactive Learning Mode
              </Badge>
            </div>
          </header>

          <main className="p-6 md:p-10 max-w-4xl mx-auto w-full space-y-8">
            <div className="bg-white/30 backdrop-blur-md p-2 rounded-full border shadow-inner">
              <div className="flex justify-between items-center px-4 font-black text-[10px] uppercase tracking-widest text-muted-foreground">
                <span>Objective: Complete the Challenge</span>
                <span className="flex items-center gap-1"><Timer className="h-3 w-3" /> Time: Unlimited</span>
              </div>
            </div>

            <Card className="rounded-[3rem] border-none shadow-2xl bg-white/80 backdrop-blur-sm p-8 md:p-12 min-h-[500px] flex items-center justify-center">
              {renderGame()}
            </Card>

            <div className="flex justify-center gap-6">
              <Button variant="outline" className="rounded-xl font-bold gap-2" onClick={() => window.location.reload()}>
                <RotateCcw className="h-4 w-4" /> Reset Game
              </Button>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
