
"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Gamepad2, 
  Trophy, 
  Star, 
  Puzzle, 
  Brain, 
  Timer, 
  ChevronRight, 
  Gamepad, 
  Sparkles,
  Zap,
  Target,
  Sword,
  Crown
} from "lucide-react"
import Image from "next/image"

const learningGames = [
  {
    id: "math-puzzle",
    title: "Sum of the Dragons",
    category: "Math",
    description: "Solve ancient math puzzles to tame the legendary fire-breathers.",
    xp: 250,
    difficulty: "Medium",
    icon: Zap,
    color: "bg-blue-500",
    img: "https://picsum.photos/seed/game-math/600/400"
  },
  {
    id: "word-builder",
    title: "Lexicon Legend",
    category: "English",
    description: "Construct powerful words to build your kingdom's towers.",
    xp: 150,
    difficulty: "Easy",
    icon: Brain,
    color: "bg-orange-500",
    img: "https://picsum.photos/seed/game-word/600/400"
  },
  {
    id: "science-match",
    title: "Element Explorer",
    category: "Science",
    description: "Match chemical symbols in a race against the clock.",
    xp: 300,
    difficulty: "Hard",
    icon: Puzzle,
    color: "bg-green-500",
    img: "https://picsum.photos/seed/game-science/600/400"
  },
  {
    id: "memory-challenge",
    title: "Pattern Pilot",
    category: "Memory",
    description: "Navigate through the stars by remembering complex flight paths.",
    xp: 200,
    difficulty: "Medium",
    icon: Target,
    color: "bg-purple-500",
    img: "https://picsum.photos/seed/game-memory/600/400"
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
    id: "quiz-2",
    title: "Shakespearean Shorts",
    type: "Drag and Drop",
    subject: "English",
    questions: 8,
    rating: 4.5,
    img: "https://picsum.photos/seed/quiz-2/400/250"
  },
  {
    id: "quiz-3",
    title: "Pythagorean Path",
    type: "Puzzle Quiz",
    subject: "Math",
    questions: 12,
    rating: 4.9,
    img: "https://picsum.photos/seed/quiz-3/400/250"
  },
  {
    id: "quiz-4",
    title: "Silicon Valley Secrets",
    type: "Matching",
    subject: "Tech",
    questions: 15,
    rating: 4.7,
    img: "https://picsum.photos/seed/quiz-4/400/250"
  }
]

export default function GamesArena() {
  const [activeTab, setActiveTab] = useState("games")
  const router = useRouter()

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
            {/* 1. Hero / Tagline */}
            <section className="text-center space-y-4">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-none px-6 py-2 rounded-full font-black uppercase tracking-widest text-xs">
                Arena Level 15
              </Badge>
              <h2 className="text-4xl md:text-6xl font-black text-foreground font-headline tracking-tight">
                Play, Solve, and Become a <span className="text-primary italic">Knowledge Champion!</span> 🏆
              </h2>
              <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-medium">
                Level up your brain with interactive games and high-stakes quizzes.
              </p>
            </section>

            {/* 2. Main Navigation Tabs */}
            <Tabs defaultValue="games" className="w-full" onValueChange={setActiveTab}>
              <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
                <TabsList className="bg-muted p-1 rounded-2xl h-14">
                  <TabsTrigger value="games" className="rounded-xl px-8 font-bold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm h-full">
                    Learning Games
                  </TabsTrigger>
                  <TabsTrigger value="quizzes" className="rounded-xl px-8 font-bold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm h-full">
                    Quiz Challenges
                  </TabsTrigger>
                </TabsList>

                <div className="flex items-center gap-4 bg-white p-2 rounded-2xl shadow-sm border">
                  <div className="px-4 text-center border-r">
                    <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Global Rank</div>
                    <div className="text-lg font-black text-primary">#452</div>
                  </div>
                  <div className="px-4 text-center">
                    <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Total XP</div>
                    <div className="text-lg font-black text-accent">12,450</div>
                  </div>
                </div>
              </div>

              <TabsContent value="games" className="space-y-10 focus-visible:outline-none">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
                          <h3 className="text-2xl font-black group-hover:text-primary transition-colors">{game.title}</h3>
                          <p className="text-muted-foreground text-sm font-medium line-clamp-2">{game.description}</p>
                        </div>
                        <div className="flex items-center justify-between pt-6">
                          <div className="flex items-center gap-2">
                            <Zap className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                            <span className="font-black text-sm">{game.xp} XP</span>
                          </div>
                          <Button className="rounded-xl font-bold gap-2 group-hover:translate-x-1 transition-transform">
                            Play Game <ChevronRight className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="quizzes" className="space-y-10 focus-visible:outline-none">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {quizChallenges.map((quiz) => (
                    <Card key={quiz.id} className="group rounded-3xl overflow-hidden border-none shadow-lg adventure-card-hover bg-white">
                      <div className="relative h-40">
                        <Image src={quiz.img} fill alt={quiz.title} className="object-cover transition-transform group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-3 left-4">
                          <Badge className="bg-white/90 text-primary border-none font-black text-[10px] uppercase tracking-tighter">
                            {quiz.type}
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-5 space-y-3">
                        <div className="flex justify-between items-center text-[10px] font-black uppercase text-muted-foreground tracking-widest">
                          <span>{quiz.subject}</span>
                          <span className="flex items-center gap-1"><Timer className="h-3 w-3" /> {quiz.questions} Qs</span>
                        </div>
                        <h4 className="font-black text-lg leading-tight line-clamp-1">{quiz.title}</h4>
                        <div className="flex items-center justify-between pt-2">
                          <div className="flex items-center gap-1 text-xs font-bold text-yellow-600">
                            <Star className="h-3 w-3 fill-yellow-600" /> {quiz.rating}
                          </div>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="rounded-lg h-8 px-3 font-bold text-xs hover:bg-primary hover:text-white transition-all"
                            onClick={() => handleStartQuiz(quiz.id)}
                          >
                            Battle
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>

            {/* 3. Stats & Milestones Section */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Card className="lg:col-span-2 rounded-[2.5rem] border-none shadow-xl bg-gradient-to-br from-primary to-primary-foreground p-8 text-white">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="relative h-40 w-40 shrink-0">
                    <div className="absolute inset-0 bg-white/20 rounded-full animate-ping" />
                    <div className="absolute inset-2 bg-white/30 rounded-full flex items-center justify-center backdrop-blur-md">
                      <Crown className="h-20 w-20 text-white fill-white" />
                    </div>
                  </div>
                  <div className="space-y-4 text-center md:text-left">
                    <h3 className="text-3xl font-black">Ready for your Rank Up?</h3>
                    <p className="opacity-90 font-medium text-lg">You need <span className="font-black">1,550 XP</span> more to reach the <span className="underline decoration-accent underline-offset-4 decoration-4">Grand Scholar</span> rank!</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm font-black">
                        <span>Rank Progress</span>
                        <span>85%</span>
                      </div>
                      <div className="h-4 w-full bg-white/20 rounded-full overflow-hidden">
                        <div className="h-full bg-accent transition-all duration-1000" style={{ width: '85%' }} />
                      </div>
                    </div>
                    <Button className="bg-white text-primary hover:bg-white/90 font-black rounded-xl h-12 px-8 shadow-xl mt-4">
                      Complete Daily Mission
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className="rounded-[2.5rem] border-none shadow-xl bg-white p-8">
                <h3 className="text-xl font-black flex items-center gap-2 mb-6">
                  <Trophy className="h-6 w-6 text-yellow-500" /> Recent Trophies
                </h3>
                <div className="space-y-4">
                  {[
                    { title: "Speed Demon", icon: Zap, color: "bg-yellow-100 text-yellow-600", desc: "Finished a quiz in under 2 mins." },
                    { title: "Perfect Score", icon: Star, color: "bg-blue-100 text-blue-600", desc: "Got 100% on Science Match." },
                    { title: "Warrior", icon: Sword, color: "bg-red-100 text-red-600", desc: "Won 5 Arena battles today." },
                  ].map((trophy, i) => (
                    <div key={i} className="flex gap-4 items-center p-3 rounded-2xl hover:bg-muted/50 transition-colors cursor-default">
                      <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${trophy.color}`}>
                        <trophy.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-black">{trophy.title}</div>
                        <div className="text-[10px] text-muted-foreground font-medium">{trophy.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="ghost" className="w-full mt-6 rounded-xl font-bold text-primary gap-2">
                  View All Achievements <ChevronRight className="h-4 w-4" />
                </Button>
              </Card>
            </section>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
