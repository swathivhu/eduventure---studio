
"use client"

import React from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  Flame, 
  Trophy, 
  Star, 
  BookOpen, 
  ArrowRight, 
  Play, 
  Rocket, 
  Gamepad2, 
  MessageSquare, 
  Lightbulb, 
  Map, 
  Video,
  CheckCircle2,
  Clock,
  Sparkles
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Dashboard() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-bold text-primary flex items-center gap-2">
                <Rocket className="h-6 w-6" /> Explorer HQ
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 bg-yellow-100 text-yellow-700 px-3 py-1.5 rounded-full font-bold animate-pulse">
                <Flame className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                <span>7 Day Streak</span>
              </div>
              <div className="hidden md:flex items-center gap-2 bg-purple-100 text-purple-700 px-3 py-1.5 rounded-full font-bold">
                <Trophy className="h-5 w-5 fill-purple-500 text-purple-500" />
                <span>2,450 XP</span>
              </div>
            </div>
          </header>

          <main className="p-6 md:p-10 space-y-10 max-w-7xl mx-auto">
            {/* 1. Welcome Header */}
            <section className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary via-primary to-accent p-8 md:p-12 text-white shadow-2xl border-4 border-white">
              <div className="relative z-10 max-w-2xl">
                <Badge variant="secondary" className="mb-6 bg-white/20 text-white border-none px-4 py-1 backdrop-blur-md">
                  Rank: Intermediate Explorer
                </Badge>
                <h2 className="text-4xl md:text-6xl font-black mb-6 font-headline tracking-tight leading-tight">
                  Welcome back, Explorer! 🚀
                </h2>
                <p className="text-xl opacity-90 mb-10 font-medium">
                  Ready for today’s learning adventure? You're only 3 quests away from your next rank!
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button className="bg-white text-primary hover:bg-white/90 font-bold rounded-2xl h-14 px-10 text-lg shadow-lg shadow-black/10">
                    Resume Mission
                  </Button>
                  <Button variant="outline" className="border-2 border-white/50 text-white hover:bg-white/10 font-bold rounded-2xl h-14 px-10 text-lg">
                    Check Logs
                  </Button>
                </div>
              </div>
              <div className="absolute right-0 bottom-0 top-0 w-1/3 hidden lg:block opacity-30">
                <Rocket className="w-full h-full p-12 rotate-12 animate-float" />
              </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* 2. Learning Streak Card */}
              <Card className="lg:col-span-1 rounded-[2rem] border-none shadow-xl bg-white overflow-hidden adventure-card-hover">
                <div className="bg-yellow-400 p-6 flex items-center justify-between">
                  <Flame className="h-12 w-12 text-white fill-white" />
                  <div className="text-right">
                    <div className="text-4xl font-black text-white">7</div>
                    <div className="text-sm font-bold text-white/80 uppercase tracking-widest">Day Streak</div>
                  </div>
                </div>
                <CardContent className="p-8 space-y-4">
                  <p className="text-center font-bold text-muted-foreground italic">
                    "Keep the streak alive! Learn something new today."
                  </p>
                  <div className="flex justify-between gap-1">
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                      <div key={i} className="flex flex-col items-center gap-2">
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold ${i < 4 ? 'bg-primary text-white shadow-md' : 'bg-muted text-muted-foreground border-2 border-dashed'}`}>
                          {i < 4 ? <CheckCircle2 className="h-4 w-4" /> : day}
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full rounded-xl font-bold bg-yellow-500 hover:bg-yellow-600 text-white border-none shadow-lg shadow-yellow-200">
                    Claim Daily Reward
                  </Button>
                </CardContent>
              </Card>

              {/* 5. Progress Bar Section (Leveling Up) */}
              <Card className="lg:col-span-2 rounded-[2rem] border-none shadow-xl bg-white adventure-card-hover p-8 flex flex-col justify-center">
                <div className="flex items-center justify-between mb-6">
                  <div className="space-y-1">
                    <h3 className="text-2xl font-black text-foreground">Explorer Level 12</h3>
                    <p className="text-primary font-bold">You’re leveling up your knowledge!</p>
                  </div>
                  <Trophy className="h-12 w-12 text-purple-500 animate-bounce" />
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-muted-foreground">Progress to Level 13</span>
                    <span className="text-primary">850 / 1000 XP</span>
                  </div>
                  <div className="h-6 w-full bg-muted rounded-full overflow-hidden shadow-inner border-2 border-muted">
                    <div className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000 ease-out" style={{ width: '85%' }} />
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-2">
                    <div className="bg-green-50 p-4 rounded-2xl flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                      <div>
                        <div className="text-xs font-bold text-green-600 uppercase">Modules Done</div>
                        <div className="text-lg font-black text-green-800">14</div>
                      </div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-2xl flex items-center gap-3">
                      <Star className="h-5 w-5 text-blue-600" />
                      <div>
                        <div className="text-xs font-bold text-blue-600 uppercase">Badges Won</div>
                        <div className="text-lg font-black text-blue-800">8</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* 3. Daily Learning Plan */}
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-3xl font-black flex items-center gap-3">
                  <Calendar className="h-8 w-8 text-primary" /> Daily Learning Plan
                </h3>
                <Badge className="bg-accent text-white border-none px-3 py-1">Today: Oct 24th</Badge>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { 
                    type: "Video Lesson", 
                    title: "Black Holes Explained", 
                    duration: "12m", 
                    icon: Video, 
                    color: "text-blue-500 bg-blue-50",
                    img: "https://picsum.photos/seed/blackhole/400/250"
                  },
                  { 
                    type: "Quiz Challenge", 
                    title: "Ancient Egypt Trivia", 
                    duration: "5m", 
                    icon: Gamepad2, 
                    color: "text-purple-500 bg-purple-50",
                    img: "https://picsum.photos/seed/egypt/400/250"
                  },
                  { 
                    type: "Curiosity Task", 
                    title: "Refine: Photosynthesis", 
                    duration: "8m", 
                    icon: Lightbulb, 
                    color: "text-orange-500 bg-orange-50",
                    img: "https://picsum.photos/seed/leaf/400/250"
                  },
                ].map((plan, i) => (
                  <Card key={i} className="group overflow-hidden rounded-[2rem] border-none shadow-lg adventure-card-hover">
                    <div className="relative h-40">
                      <Image src={plan.img} fill alt={plan.title} className="object-cover transition-transform group-hover:scale-110" />
                      <div className="absolute inset-0 bg-black/20" />
                      <div className="absolute top-4 left-4">
                        <Badge className={`${plan.color} border-none font-bold`}>{plan.type}</Badge>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h4 className="text-xl font-bold mb-3">{plan.title}</h4>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
                          <Clock className="h-4 w-4" /> {plan.duration}
                        </div>
                        <Button size="sm" className="rounded-xl font-bold gap-1 bg-primary/10 text-primary hover:bg-primary hover:text-white border-none transition-all">
                          Start <Play className="h-3 w-3 fill-current" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* 4. Quick Access Section */}
            <section className="space-y-6">
              <h3 className="text-3xl font-black flex items-center gap-3">
                <Sparkles className="h-8 w-8 text-accent" /> Quick Access
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
                {[
                  { title: "AI Study Buddy", icon: MessageSquare, href: "/study-buddy", color: "bg-blue-500" },
                  { title: "Learning Hub", icon: Video, href: "/learning", color: "bg-teal-500" },
                  { title: "Quiz Arena", icon: Gamepad2, href: "/games", color: "bg-purple-500" },
                  { title: "Treasure Hunt", icon: Map, href: "/treasure-hunt", color: "bg-orange-500" },
                  { title: "Curiosity Box", icon: Lightbulb, href: "/refiner", color: "bg-pink-500" },
                ].map((item) => (
                  <Link href={item.href} key={item.title}>
                    <Card className="h-full rounded-3xl border-none shadow-md hover:shadow-xl adventure-card-hover group cursor-pointer overflow-hidden text-center p-6 bg-white">
                      <div className={`mx-auto h-16 w-16 rounded-2xl ${item.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                        <item.icon className="h-8 w-8" />
                      </div>
                      <h4 className="font-black text-sm text-foreground">{item.title}</h4>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}

import { Calendar } from "lucide-react"
