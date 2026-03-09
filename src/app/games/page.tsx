
"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Gamepad2, 
  Trophy, 
  Star, 
  Puzzle, 
  Brain, 
  Timer, 
  ChevronRight, 
  Zap,
  Target,
  Sword,
  Crown,
  BookOpen
} from "lucide-react"
import Image from "next/image"

const learningGames = [
  {
    id: "planet-match",
    title: "Planet Match",
    category: "Science",
    description: "Match the planets with their names and discover secrets of the solar system.",
    xp: 250,
    difficulty: "Medium",
    icon: Target,
    color: "bg-blue-500",
    img: "https://picsum.photos/seed/game-planets/600/400"
  },
  {
    id: "word-builder",
    title: "Word Builder",
    category: "English",
    description: "Unscramble complex scientific terms to build your vocabulary.",
    xp: 300,
    difficulty: "Medium",
    icon: Brain,
    color: "bg-orange-500",
    img: "https://picsum.photos/seed/game-words/600/400"
  },
  {
    id: "memory-challenge",
    title: "Memory Challenge",
    category: "General",
    description: "Test your memory by matching pairs of educational concepts and images.",
    xp: 200,
    difficulty: "Easy",
    icon: Puzzle,
    color: "bg-purple-500",
    img: "https://picsum.photos/seed/game-memory-2/600/400"
  },
  {
    id: "math-puzzle",
    title: "Math Puzzle",
    category: "Math",
    description: "Solve rapid-fire equations to tame the legendary fire-breathers.",
    xp: 350,
    difficulty: "Hard",
    icon: Zap,
    color: "bg-green-500",
    img: "https://picsum.photos/seed/game-math-2/600/400"
  }
]

const quizChallenges = [
  {
    id: "quiz-1",
    title: "The Big Bang Theory",
    type: "Multiple Choice",
    subject: "Science",
    questions: 10,
    rating: 4.8,
    img: "https://picsum.photos/seed/quiz-1/400/250"
  },
  {
    id: "quiz-3",
    title: "Pythagorean Path",
    type: "Puzzle Quiz",
    subject: "Math",
    questions: 12,
    rating: 4.9,
    img: "https://picsum.photos/seed/quiz-3/400/250"
  }
]

export default function GamesArena() {
  const router = useRouter()

  const handleStartGame = (gameId: string) => {
    router.push(`/games/play/${gameId}`)
  }

  const handleStartQuiz = (quizId: string) => {
    router.push(`/games/quiz/${quizId}`)
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-bold text-primary flex items-center gap-2">
                <Gamepad2 className="h-6 w-6" /> Games & Quiz Arena
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-yellow-100 text-yellow-700 px-3 py-1.5 rounded-full font-bold">
                <Crown className="h-4 w-4 fill-yellow-500" />
                <span className="text-xs uppercase">Knowledge Champion</span>
              </div>
            </div>
          </header>

          <main className="p-6 md:p-10 max-w-7xl mx-auto space-y-12 w-full">
            <section className="text-center space-y-4">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-none px-6 py-2 rounded-full font-black uppercase tracking-widest text-xs">
                Arena Level 15
              </Badge>
              <h2 className="text-4xl md:text-6xl font-black text-foreground font-headline tracking-tight">
                Play, Solve, and Become a <span className="text-primary italic">Knowledge Champion!</span> 🏆
              </h2>
            </section>

            <Tabs defaultValue="games" className="w-full">
              <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
                <TabsList className="bg-muted p-1 rounded-2xl h-14">
                  <TabsTrigger value="games" className="rounded-xl px-8 font-bold data-[state=active]:bg-white h-full">
                    Interactive Games
                  </TabsTrigger>
                  <TabsTrigger value="quizzes" className="rounded-xl px-8 font-bold data-[state=active]:bg-white h-full">
                    Quiz Challenges
                  </TabsTrigger>
                </TabsList>

                <div className="flex items-center gap-4 bg-white p-2 rounded-2xl shadow-sm border">
                  <div className="px-4 text-center">
                    <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Global Rank</div>
                    <div className="text-lg font-black text-primary">#452</div>
                  </div>
                </div>
              </div>

              <TabsContent value="games" className="grid grid-cols-1 md:grid-cols-2 gap-8 outline-none">
                {learningGames.map((game) => (
                  <Card key={game.id} className="group overflow-hidden rounded-[2.5rem] border-none shadow-xl adventure-card-hover flex flex-col md:flex-row bg-white">
                    <div className="relative w-full md:w-48 h-48 md:h-auto shrink-0">
                      <Image 
                        src={game.img} 
                        fill 
                        alt={game.title} 
                        className="object-cover transition-transform group-hover:scale-110"
                      />
                      <div className={`absolute top-4 left-4 h-10 w-10 rounded-xl ${game.color} flex items-center justify-center text-white shadow-lg`}>
                        <game.icon className="h-6 w-6" />
                      </div>
                    </div>
                    <CardContent className="p-8 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <Badge className="bg-primary/10 text-primary border-none font-bold">{game.category}</Badge>
                          <Badge variant="outline" className="border-muted-foreground/20 text-muted-foreground text-[10px] uppercase font-black">{game.difficulty}</Badge>
                        </div>
                        <h3 className="text-2xl font-black">{game.title}</h3>
                        <p className="text-muted-foreground text-sm font-medium">{game.description}</p>
                      </div>
                      <div className="flex items-center justify-between pt-6">
                        <div className="flex items-center gap-2">
                          <Zap className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                          <span className="font-black text-sm">{game.xp} XP</span>
                        </div>
                        <Button 
                          className="rounded-xl font-bold gap-2"
                          onClick={() => handleStartGame(game.id)}
                        >
                          Play Game <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="quizzes" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 outline-none">
                {quizChallenges.map((quiz) => (
                  <Card key={quiz.id} className="group rounded-3xl overflow-hidden border-none shadow-lg adventure-card-hover bg-white">
                    <div className="relative h-40">
                      <Image src={quiz.img} fill alt={quiz.title} className="object-cover" />
                    </div>
                    <CardContent className="p-5 space-y-3">
                      <h4 className="font-black text-lg">{quiz.title}</h4>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="w-full rounded-lg font-bold"
                        onClick={() => handleStartQuiz(quiz.id)}
                      >
                        Start Battle
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
