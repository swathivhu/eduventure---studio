
"use client"

import React, { useMemo } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { 
  Flame, 
  Trophy, 
  Calendar, 
  Zap, 
  Star, 
  ChevronRight, 
  CheckCircle2, 
  Lock,
  ArrowRight,
  TrendingUp,
  History
} from "lucide-react"
import { useUser, useFirestore, useDoc } from "@/firebase"
import { doc } from "firebase/firestore"
import { cn } from "@/lib/utils"

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

const MILESTONES = [
  { days: 3, title: "Warm Up", reward: "50 XP", icon: Zap, color: "text-blue-500", bg: "bg-blue-50" },
  { days: 7, title: "The Bronze Torch", reward: "150 XP", icon: Flame, color: "text-orange-500", bg: "bg-orange-50" },
  { days: 14, title: "Knowledge Runner", reward: "300 XP", icon: Star, color: "text-yellow-500", bg: "bg-yellow-50" },
  { days: 30, title: "Legendary Streak", reward: "1000 XP", icon: Trophy, color: "text-purple-500", bg: "bg-purple-50" },
]

export default function StreaksPage() {
  const { user } = useUser()
  const db = useFirestore()
  
  const userRef = useMemo(() => user ? doc(db, "users", user.uid) : null, [user, db])
  const { data: profile } = useDoc(userRef as any)

  const currentStreak = profile?.streak || 0
  const longestStreak = profile?.longestStreak || Math.max(currentStreak, 12)
  const xpGained = (profile?.missionsCompleted || 0) * 50

  // Mock data for the weekly view
  const completedDays = [0, 1, 2, 3] // Mon, Tue, Wed, Thu are done

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-[#fefce8]/30 w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-bold text-orange-600 flex items-center gap-2">
                <Flame className="h-6 w-6" /> Learning Streaks
              </h1>
            </div>
          </header>

          <main className="p-6 md:p-10 max-w-5xl mx-auto space-y-10 w-full">
            {/* 1. Hero / Main Streak Display */}
            <section className="text-center space-y-6">
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-orange-200 rounded-full blur-3xl animate-pulse opacity-50 scale-150" />
                <div className="relative bg-white rounded-[3rem] p-12 shadow-2xl border-8 border-orange-50">
                  <Flame className="h-24 w-24 text-orange-500 mx-auto fill-orange-500 animate-bounce" />
                  <div className="mt-4 space-y-1">
                    <span className="text-7xl font-black text-foreground tracking-tighter">
                      {currentStreak}
                    </span>
                    <p className="text-xl font-black text-orange-600 uppercase tracking-widest">
                      Day Streak!
                    </p>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-black">You&apos;re on fire, Explorer! 🔥</h2>
                <p className="text-muted-foreground text-lg font-medium italic">
                  Keep the momentum going to unlock massive XP bonuses.
                </p>
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* 2. Weekly Consistency Tracker */}
              <Card className="rounded-[2.5rem] border-none shadow-xl bg-white p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-black flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" /> This Week
                  </h3>
                  <Badge variant="secondary" className="bg-green-100 text-green-700 font-bold">
                    Goal: 7 / 7 Days
                  </Badge>
                </div>
                <div className="flex justify-between items-center px-2">
                  {WEEK_DAYS.map((day, idx) => {
                    const isDone = completedDays.includes(idx)
                    return (
                      <div key={day} className="flex flex-col items-center gap-3">
                        <div className={cn(
                          "h-12 w-12 rounded-2xl flex items-center justify-center transition-all shadow-md",
                          isDone ? "bg-orange-500 text-white" : "bg-muted text-muted-foreground/30 border-2 border-dashed"
                        )}>
                          {isDone ? <CheckCircle2 className="h-6 w-6" /> : <div className="h-2 w-2 rounded-full bg-current" />}
                        </div>
                        <span className={cn(
                          "text-xs font-black uppercase tracking-widest",
                          isDone ? "text-orange-600" : "text-muted-foreground"
                        )}>
                          {day}
                        </span>
                      </div>
                    )
                  })}
                </div>
                <div className="pt-4 p-4 bg-orange-50 rounded-2xl border border-orange-100 flex items-center gap-4">
                  <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <TrendingUp className="h-5 w-5 text-orange-500" />
                  </div>
                  <p className="text-sm font-bold text-orange-800 leading-snug">
                    Come back tomorrow to hit your 5-day milestone and earn +50 XP!
                  </p>
                </div>
              </Card>

              {/* 3. Streak Stats */}
              <div className="grid grid-cols-1 gap-6">
                <Card className="rounded-[2rem] border-none shadow-lg bg-white p-6 flex items-center gap-6">
                  <div className="h-16 w-16 bg-purple-50 rounded-2xl flex items-center justify-center shrink-0">
                    <History className="h-8 w-8 text-purple-500" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">Personal Best</p>
                    <h4 className="text-3xl font-black">{longestStreak} Days</h4>
                  </div>
                </Card>
                <Card className="rounded-[2rem] border-none shadow-lg bg-white p-6 flex items-center gap-6">
                  <div className="h-16 w-16 bg-yellow-50 rounded-2xl flex items-center justify-center shrink-0">
                    <Zap className="h-8 w-8 text-yellow-500 fill-yellow-500" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">XP Streak Multiplier</p>
                    <h4 className="text-3xl font-black">1.2x Active</h4>
                  </div>
                </Card>
              </div>
            </div>

            {/* 4. Milestone Roadmap */}
            <section className="space-y-6">
              <h3 className="text-2xl font-black flex items-center gap-3">
                <Trophy className="h-6 w-6 text-yellow-500" /> Milestone Rewards
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {MILESTONES.map((m) => {
                  const isClaimed = currentStreak >= m.days
                  return (
                    <Card key={m.days} className={cn(
                      "rounded-[2rem] border-none shadow-lg overflow-hidden transition-all",
                      isClaimed ? "bg-white" : "bg-white/50 opacity-70 grayscale-[0.5]"
                    )}>
                      <div className={cn("h-2 w-full", isClaimed ? "bg-orange-500" : "bg-muted")} />
                      <div className="p-6 text-center space-y-4">
                        <div className={cn("h-16 w-16 mx-auto rounded-[1.25rem] flex items-center justify-center shadow-inner", m.bg)}>
                          {isClaimed ? <m.icon className={cn("h-8 w-8", m.color)} /> : <Lock className="h-6 w-6 text-muted-foreground/40" />}
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-black text-lg">{m.title}</h4>
                          <p className="text-xs font-bold text-muted-foreground">{m.days} Day Streak</p>
                        </div>
                        <Badge className={cn("border-none px-4", isClaimed ? "bg-green-100 text-green-700" : "bg-muted text-muted-foreground")}>
                          {isClaimed ? "Claimed" : m.reward}
                        </Badge>
                      </div>
                    </Card>
                  )
                })}
              </div>
            </section>

            {/* 5. Encouragement CTA */}
            <Card className="rounded-[3rem] border-none shadow-2xl bg-gradient-to-br from-orange-500 to-red-600 text-white p-10 overflow-hidden relative">
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="space-y-4 flex-1">
                  <h3 className="text-3xl font-black tracking-tight">The Quest for Knowledge never stops!</h3>
                  <p className="text-lg font-medium opacity-90">
                    Finish one lesson today to keep your {currentStreak} day streak alive.
                  </p>
                  <Button size="lg" className="bg-white text-orange-600 hover:bg-orange-50 font-black rounded-xl gap-2 shadow-xl shadow-orange-950/20" asChild>
                    <a href="/learning">
                      Launch Today's Mission <ArrowRight className="h-5 w-5" />
                    </a>
                  </Button>
                </div>
                <div className="hidden md:block">
                  <div className="h-40 w-40 bg-white/20 rounded-[2.5rem] backdrop-blur-md border-4 border-white/30 flex items-center justify-center rotate-12">
                    <Flame className="h-20 w-20 text-white fill-white animate-pulse" />
                  </div>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            </Card>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
