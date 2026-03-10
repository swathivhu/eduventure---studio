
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
  History,
  Loader2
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

export default function StreakPage() {
  const { user, loading: authLoading } = useUser()
  const db = useFirestore()
  
  const userRef = useMemo(() => user ? doc(db, "users", user.uid) : null, [user, db])
  const { data: profile, loading: profileLoading } = useDoc(userRef as any)

  if (authLoading || profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    )
  }

  const currentStreak = profile?.streak || 0
  const longestStreak = profile?.longestStreak || currentStreak

  // Check if active today
  const lastActiveDate = profile?.lastActiveDate ? new Date(profile.lastActiveDate) : null
  const today = new Date()
  const isActiveToday = lastActiveDate && 
    lastActiveDate.getDate() === today.getDate() && 
    lastActiveDate.getMonth() === today.getMonth() && 
    lastActiveDate.getFullYear() === today.getFullYear()

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-[#fefce8]/30 w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-bold text-orange-600 flex items-center gap-2">
                <Flame className="h-6 w-6" /> Learning Streak
              </h1>
            </div>
          </header>

          <main className="p-6 md:p-10 max-w-5xl mx-auto space-y-10 w-full">
            <section className="text-center space-y-6">
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-orange-200 rounded-full blur-3xl animate-pulse opacity-50 scale-150" />
                <div className="relative bg-white rounded-[3rem] p-12 shadow-2xl border-8 border-orange-50">
                  <Flame className={cn("h-24 w-24 mx-auto fill-orange-500", isActiveToday ? "text-orange-500 animate-bounce" : "text-slate-300 fill-slate-200")} />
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
                <h2 className="text-3xl font-black">
                  {isActiveToday ? "You're on fire, Explorer! 🔥" : "Complete a mission to keep your streak! ⏳"}
                </h2>
                <p className="text-muted-foreground text-lg font-medium italic">
                  Consistency is the secret to mastering the galaxy.
                </p>
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="rounded-[2.5rem] border-none shadow-xl bg-white p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-black flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" /> Daily Milestone
                  </h3>
                  <Badge variant={isActiveToday ? "default" : "outline"} className={isActiveToday ? "bg-green-100 text-green-700 border-none" : ""}>
                    {isActiveToday ? "Today: Complete!" : "Today: Action Required"}
                  </Badge>
                </div>
                <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100 flex items-center gap-4">
                  <TrendingUp className="h-8 w-8 text-orange-500 shrink-0" />
                  <p className="text-sm font-bold text-orange-800 leading-snug">
                    Your current level multiplier is 1.{currentStreak}x. Keep growing!
                  </p>
                </div>
              </Card>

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
                    <h4 className="text-3xl font-black">Active</h4>
                  </div>
                </Card>
              </div>
            </div>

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
                          {isClaimed ? "Unlocked" : m.reward}
                        </Badge>
                      </div>
                    </Card>
                  )
                })}
              </div>
            </section>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
