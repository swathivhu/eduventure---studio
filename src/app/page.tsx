"use client"

import React from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Flame, 
  Trophy, 
  Rocket, 
  Gamepad2, 
  MessageSquare, 
  Lightbulb, 
  Map as MapIcon, 
  Video,
  CheckCircle2,
  Clock,
  Sparkles,
  Calendar,
  Play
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
                <Rocket className="h-6 w-6 animate-float" /> Explorer HQ
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 bg-yellow-100 text-yellow-700 px-3 py-1.5 rounded-full font-bold">
                <Flame className="h-5 w-5 fill-yellow-500 text-yellow-500 animate-pulse" />
                <span>7 Day Streak</span>
              </div>
              <div className="hidden md:flex items-center gap-2 bg-purple-100 text-purple-700 px-3 py-1.5 rounded-full font-bold">
                <Trophy className="h-5 w-5 fill-purple-500 text-purple-500" />
                <span>2,450 XP</span>
              </div>
            </div>
          </header>

          <main className="p-6 md:p-10 space-y-12 max-w-7xl mx-auto animate-in fade-in duration-700">
            {/* 1. Welcome Header */}
            <section className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-primary via-primary to-accent p-10 md:p-14 text-white shadow-2xl border-4 border-white/20 group">
              <div className="relative z-10 max-w-2xl space-y-6">
                <Badge variant="secondary" className="bg-white/20 text-white border-none px-6 py-2 backdrop-blur-md rounded-full font-black uppercase tracking-widest text-xs">
                  Rank: Intermediate Explorer
                </Badge>
                <h2 className="text-4xl md:text-7xl font-black font-headline tracking-tighter leading-none">
                  Welcome back, <span className="text-accent italic">Explorer!</span> 🚀
                </h2>
                <p className="text-xl opacity-90 font-medium max-w-md">
                  Ready for today’s learning adventure? You're only 3 quests away from your next rank!
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <Button className="bg-white text-primary hover:bg-accent hover:text-white font-black rounded-2xl h-16 px-12 text-xl shadow-xl shadow-black/10 transition-all active:scale-95">
                    Resume Mission
                  </Button>
                  <Button variant="outline" className="border-2 border-white/50 text-white hover:bg-white/10 font-black rounded-2xl h-16 px-12 text-xl backdrop-blur-sm">
                    Check Logs
                  </Button>
                </div>
              </div>
              <div className="absolute right-0 bottom-0 top-0 w-1/3 hidden lg:block opacity-20 group-hover:opacity-40 transition-opacity">
                <Rocket className="w-full h-full p-12 rotate-12 animate-float" />
              </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {/* 2. Learning Streak Card */}
              <Card className="lg:col-span-1 rounded-[2.5rem] border-none shadow-xl bg-white overflow-hidden adventure-card-hover group">
                <div className="bg-yellow-400 p-8 flex items-center justify-between group-hover:bg-yellow-500 transition-colors">
                  <Flame className="h-14 w-14 text-white fill-white animate-pulse" />
                  <div className="text-right">
                    <div className="text-5xl font-black text-white">7</div>
                    <div className="text-sm font-bold text-white/80 uppercase tracking-widest">Day Streak</div>
                  </div>
                </div>
                <CardContent className="p-10 space-y-6">
                  <p className="text-center font-bold text-muted-foreground italic text-lg">
                    "Keep the streak alive! Learn something new today."
                  </p>
                  <div className="flex justify-between gap-2">
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                      <div key={i} className="flex flex-col items-center gap-2">
                        <div className={`h-10 w-10 rounded-full flex items-center justify-center text-xs font-black transition-all ${i < 4 ? 'bg-primary text-white shadow-lg scale-110' : 'bg-muted text-muted-foreground border-2 border-dashed'}`}>
                          {i < 4 ? <CheckCircle2 className="h-5 w-5" /> : day}
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full h-14 rounded-2xl font-black bg-yellow-500 hover:bg-yellow-600 text-white border-none shadow-xl shadow-yellow-100 transition-all active:scale-95">
                    Claim Daily Reward
                  </Button>
                </CardContent>
              </Card>

              {/* 3. Progress Bar Section */}
              <Card className="lg:col-span-2 rounded-[2.5rem] border-none shadow-xl bg-white adventure-card-hover p-10 flex flex-col justify-center space-y-8">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <h3 className="text-3xl font-black text-foreground">Explorer Level 12</h3>
                    <p className="text-primary font-bold text-lg">You’re leveling up your knowledge!</p>
                  </div>
                  <div className="h-20 w-20 bg-purple-100 rounded-[1.5rem] flex items-center justify-center">
                    <Trophy className="h-10 w-10 text-purple-600 animate-bounce" />
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="flex justify-between text-base font-black">
                    <span className="text-muted-foreground">Progress to Level 13</span>
                    <span className="text-primary">850 / 1000 XP</span>
                  </div>
                  <div className="h-8 w-full bg-muted rounded-full overflow-hidden shadow-inner border-4 border-white">
                    <div className="h-full bg-gradient-to-r from-primary via-accent to-secondary transition-all duration-1000 ease-out" style={{ width: '85%' }} />
                  </div>
                  <div className="grid grid-cols-2 gap-6 pt-4">
                    <div className="bg-green-50 p-6 rounded-[2rem] flex items-center gap-4 border-2 border-green-100">
                      <div className="h-12 w-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                        <CheckCircle2 className="h-6 w-6 text-green-600" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-green-600 uppercase tracking-widest">Modules Done</div>
                        <div className="text-2xl font-black text-green-800">14</div>
                      </div>
                    </div>
                    <div className="bg-blue-50 p-6 rounded-[2rem] flex items-center gap-4 border-2 border-blue-100">
                      <div className="h-12 w-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                        <Sparkles className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-blue-600 uppercase tracking-widest">Badges Won</div>
                        <div className="text-2xl font-black text-blue-800">8</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* 4. Daily Learning Plan */}
            <section className="space-y-8 pt-6">
              <div className="flex items-center justify-between">
                <h3 className="text-4xl font-black flex items-center gap-4 text-foreground">
                  <Calendar className="h-10 w-10 text-primary" /> Daily Learning Plan
                </h3>
                <Badge className="bg-accent text-white border-none px-6 py-2 rounded-full font-black uppercase tracking-widest text-xs">Oct 24th</Badge>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { 
                    type: "Video Lesson", 
                    title: "Black Holes Explained", 
                    duration: "12m", 
                    icon: Video, 
                    color: "bg-blue-500",
                    img: "https://picsum.photos/seed/blackhole/600/400"
                  },
                  { 
                    type: "Quiz Challenge", 
                    title: "Ancient Egypt Trivia", 
                    duration: "5m", 
                    icon: Gamepad2, 
                    color: "bg-purple-500",
                    img: "https://picsum.photos/seed/egypt/600/400"
                  },
                  { 
                    type: "Curiosity Task", 
                    title: "Refine: Photosynthesis", 
                    duration: "8m", 
                    icon: Lightbulb, 
                    color: "bg-orange-500",
                    img: "https://picsum.photos/seed/leaf/600/400"
                  },
                ].map((plan, i) => (
                  <Card key={i} className="group overflow-hidden rounded-[2.5rem] border-none shadow-xl adventure-card-hover bg-white">
                    <div className="relative h-56">
                      <Image src={plan.img} fill alt={plan.title} className="object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute top-6 left-6">
                        <Badge className={`${plan.color} text-white border-none font-black px-4 py-1.5 rounded-full text-xs`}>{plan.type}</Badge>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                         <div className="bg-white/90 p-5 rounded-full shadow-2xl scale-0 group-hover:scale-100 transition-transform duration-300">
                           <Play className="h-8 w-8 fill-primary text-primary" />
                         </div>
                      </div>
                    </div>
                    <CardContent className="p-8 space-y-6">
                      <h4 className="text-2xl font-black group-hover:text-primary transition-colors">{plan.title}</h4>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 text-base text-muted-foreground font-bold">
                          <Clock className="h-5 w-5 text-primary" /> {plan.duration}
                        </div>
                        <Button className="rounded-[1.2rem] font-black h-12 px-6 bg-primary/10 text-primary hover:bg-primary hover:text-white border-none transition-all group-hover:scale-105">
                          Start Mission
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* 5. Quick Access Section */}
            <section className="space-y-8 pt-6 pb-12">
              <h3 className="text-4xl font-black flex items-center gap-4 text-foreground">
                <Sparkles className="h-10 w-10 text-accent animate-spin-slow" /> Quick Access
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
                {[
                  { title: "AI Study Buddy", icon: MessageSquare, href: "/study-buddy", color: "bg-blue-500", delay: "delay-0" },
                  { title: "Learning Hub", icon: Video, href: "/learning", color: "bg-teal-500", delay: "delay-75" },
                  { title: "Quiz Arena", icon: Gamepad2, href: "/games", color: "bg-purple-500", delay: "delay-100" },
                  { title: "Treasure Hunt", icon: MapIcon, href: "/treasure-hunt", color: "bg-orange-500", delay: "delay-150" },
                  { title: "Curiosity Box", icon: Lightbulb, href: "/refiner", color: "bg-pink-500", delay: "delay-200" },
                ].map((item) => (
                  <Link href={item.href} key={item.title} className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${item.delay}`}>
                    <Card className="h-full rounded-[2.5rem] border-none shadow-lg hover:shadow-2xl adventure-card-hover group cursor-pointer overflow-hidden text-center p-8 bg-white flex flex-col items-center justify-center gap-4">
                      <div className={`h-20 w-20 rounded-[1.8rem] ${item.color} flex items-center justify-center text-white group-hover:rotate-12 group-hover:scale-110 transition-all shadow-xl shadow-black/5`}>
                        <item.icon className="h-10 w-10" />
                      </div>
                      <h4 className="font-black text-lg text-foreground tracking-tight">{item.title}</h4>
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
