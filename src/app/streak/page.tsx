"use client"

import React, { useMemo, useState, useEffect } from "react"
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
  Loader2,
  Sparkles,
  Bot,
  Info
} from "lucide-react"
import { useUser, useFirestore, useDoc } from "@/firebase"
import { doc } from "firebase/firestore"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

const MILESTONES = [
  { days: 3, title: "Spark Initiate", reward: "50 XP", icon: Zap, color: "text-blue-500", bg: "bg-blue-50" },
  { days: 7, title: "Bronze Torch", reward: "150 XP", icon: Flame, color: "text-orange-500", bg: "bg-orange-50" },
  { days: 14, title: "Silver Blaze", reward: "300 XP", icon: Star, color: "text-yellow-500", bg: "bg-yellow-50" },
  { days: 30, title: "Solar Master", reward: "1000 XP", icon: Trophy, color: "text-purple-500", bg: "bg-purple-50" },
]

export default function StreakPage() {
  const { user, loading: authLoading } = useUser()
  const db = useFirestore()
  
  const userRef = useMemo(() => user ? doc(db, "users", user.uid) : null, [user, db])
  const { data: profile, loading: profileLoading } = useDoc(userRef as any)

  const [showMascotTip, setShowMascotTip] = useState(true)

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

  // Mock data for weekly view based on current day
  const dayIndex = (today.getDay() + 6) % 7 // Shift Sunday to end
  const weeklyStatus = WEEK_DAYS.map((_, i) => i < dayIndex || (i === dayIndex && isActiveToday))

  const mascotMessage = isActiveToday 
    ? "You're doing incredible! Your brain is literally on fire right now. Keep that momentum!"
    : "The mission is waiting, Explorer! Just one activity today to keep your fire alive."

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

          <main className="p-6 md:p-10 max-w-5xl mx-auto space-y-10 w-full animate-in fade-in duration-700">
            {/* 1. Mascot & Streak Hero */}
            <section className="flex flex-col items-center text-center space-y-8">
              <div className="relative">
                <motion.div 
                  animate={{ 
                    scale: isActiveToday ? [1, 1.1, 1] : 1,
                    rotate: isActiveToday ? [0, 5, -5, 0] : 0
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="relative z-10"
                >
                  <div className="absolute inset-0 bg-orange-200 rounded-full blur-3xl opacity-50 scale-150 animate-pulse" />
                  <div className="relative bg-white rounded-[4rem] p-12 shadow-2xl border-8 border-orange-50 overflow-hidden">
                    <AnimatePresence mode="wait">
                      {isActiveToday ? (
                        <motion.div
                          key="active-flame"
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -20, opacity: 0 }}
                        >
                          <Flame className="h-32 w-32 mx-auto text-orange-500 fill-orange-500 drop-shadow-[0_0_15px_rgba(249,115,22,0.5)]" />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="inactive-flame"
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -20, opacity: 0 }}
                        >
                          <Flame className="h-32 w-32 mx-auto text-slate-300 fill-slate-100" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <div className="mt-4 space-y-1">
                      <span className="text-8xl font-black text-foreground tracking-tighter leading-none">
                        {currentStreak}
                      </span>
                      <p className="text-xl font-black text-orange-600 uppercase tracking-widest">
                        Day Streak!
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Mascot Sparky */}
                <motion.div 
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  className="absolute -right-24 -bottom-4 hidden lg:block"
                >
                  <div className="bg-white p-4 rounded-3xl shadow-xl border-2 border-orange-100 max-w-[200px] relative">
                    <p className="text-xs font-bold text-slate-600 leading-relaxed italic">
                      "{mascotMessage}"
                    </p>
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-b-2 border-r-2 border-orange-100 rotate-45" />
                  </div>
                  <div className="mt-4 h-20 w-20 bg-primary rounded-full flex items-center justify-center mx-auto shadow-lg border-4 border-white animate-bounce">
                    <Bot className="h-10 w-10 text-white" />
                  </div>
                </motion.div>
              </div>

              <div className="space-y-2">
                <h2 className="text-4xl font-black text-slate-900 tracking-tight">
                  {isActiveToday ? "The galaxy is watching you shine! 🌟" : "Don't let the fire go out, Explorer!"}
                </h2>
                <div className="flex items-center justify-center gap-2">
                  <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100 border-none font-black px-4 py-1.5 rounded-full">
                    {isActiveToday ? "DAILY GOAL COMPLETE" : "DAILY GOAL: INCOMPLETE"}
                  </Badge>
                </div>
              </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* 2. Weekly Consistency Tracker */}
              <Card className="lg:col-span-2 rounded-[3rem] border-none shadow-xl bg-white p-8 space-y-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-black flex items-center gap-3">
                    <Calendar className="h-7 w-7 text-primary" /> Weekly Adventure Log
                  </h3>
                  <div className="flex items-center gap-2 text-xs font-black text-muted-foreground uppercase">
                    <span className="h-3 w-3 rounded-full bg-orange-500" /> Active
                    <span className="h-3 w-3 rounded-full bg-slate-100 ml-2" /> Pending
                  </div>
                </div>

                <div className="flex justify-between items-center px-2">
                  {WEEK_DAYS.map((day, idx) => {
                    const isDone = weeklyStatus[idx]
                    const isToday = idx === dayIndex
                    return (
                      <div key={day} className="flex flex-col items-center gap-4">
                        <motion.div 
                          whileHover={{ scale: 1.1 }}
                          className={cn(
                            "h-14 w-14 rounded-2xl flex items-center justify-center transition-all shadow-md relative",
                            isDone ? "bg-orange-500 text-white" : "bg-slate-100 text-slate-300",
                            isToday && !isDone && "border-2 border-dashed border-orange-400"
                          )}
                        >
                          {isDone ? <CheckCircle2 className="h-7 w-7" /> : <div className="h-2 w-2 rounded-full bg-current" />}
                          {isToday && (
                            <div className="absolute -top-2 bg-primary text-white text-[8px] font-black px-2 py-0.5 rounded-full shadow-sm">
                              TODAY
                            </div>
                          )}
                        </motion.div>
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

                <div className="p-6 bg-blue-50 rounded-3xl border border-blue-100 flex items-center gap-6">
                  <div className="h-14 w-14 bg-white rounded-2xl flex items-center justify-center shadow-sm shrink-0">
                    <TrendingUp className="h-7 w-7 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-blue-900 leading-tight mb-1">XP Multiplier Active!</p>
                    <p className="text-xs font-medium text-blue-700">
                      Your {currentStreak}-day streak gives you a <span className="font-black">1.{currentStreak}x</span> multiplier on all activities today.
                    </p>
                  </div>
                </div>
              </Card>

              {/* 3. Personal Records */}
              <div className="space-y-6">
                <Card className="rounded-[2.5rem] border-none shadow-lg bg-white p-8 flex flex-col justify-center gap-2 text-center group hover:-translate-y-1 transition-all">
                  <div className="h-16 w-16 bg-purple-50 rounded-2xl flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform">
                    <History className="h-8 w-8 text-purple-500" />
                  </div>
                  <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Personal Best</p>
                  <h4 className="text-4xl font-black text-slate-900">{longestStreak} Days</h4>
                </Card>

                <Card className="rounded-[2.5rem] border-none shadow-lg bg-gradient-to-br from-orange-500 to-red-600 p-8 text-white text-center space-y-4">
                  <div className="h-16 w-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto backdrop-blur-md">
                    <Zap className="h-8 w-8 text-white fill-white animate-pulse" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xl font-black">Daily Mission</h4>
                    <p className="text-xs font-medium opacity-90 leading-relaxed">Complete any lesson or quiz to protect your streak!</p>
                  </div>
                  <Button variant="secondary" className="w-full rounded-xl font-black bg-white text-orange-600 hover:bg-orange-50 border-none h-12 gap-2 shadow-xl" asChild>
                    <a href="/learning">Launch Lesson <ArrowRight className="h-4 w-4" /></a>
                  </Button>
                </Card>
              </div>
            </div>

            {/* 4. Milestone Roadmap */}
            <section className="space-y-8 pt-4">
              <div className="flex items-center justify-between">
                <h3 className="text-3xl font-black flex items-center gap-3">
                  <Trophy className="h-8 w-8 text-yellow-500" /> Milestone Rewards
                </h3>
                <Badge variant="outline" className="border-slate-200 text-slate-500 font-bold px-4">
                  3 / 12 Unlocked
                </Badge>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {MILESTONES.map((m) => {
                  const isClaimed = currentStreak >= m.days
                  const progressToMilestone = Math.min((currentStreak / m.days) * 100, 100)
                  
                  return (
                    <Card key={m.days} className={cn(
                      "group rounded-[3rem] border-none shadow-xl overflow-hidden transition-all duration-500",
                      isClaimed ? "bg-white ring-4 ring-orange-100" : "bg-white/50 opacity-80"
                    )}>
                      <div className="p-8 text-center space-y-6">
                        <div className={cn(
                          "h-24 w-24 mx-auto rounded-[2rem] flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6",
                          m.bg
                        )}>
                          {isClaimed ? (
                            <m.icon className={cn("h-12 w-12", m.color)} />
                          ) : (
                            <Lock className="h-10 w-10 text-muted-foreground/30" />
                          )}
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-black text-xl text-slate-900">{m.title}</h4>
                          <div className="space-y-3">
                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                              <span className={isClaimed ? "text-orange-600" : "text-muted-foreground"}>{currentStreak} / {m.days} DAYS</span>
                              <span className="text-primary">{m.reward}</span>
                            </div>
                            <Progress value={progressToMilestone} className="h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div className={cn("h-full transition-all duration-1000", isClaimed ? "bg-orange-500" : "bg-primary")} />
                            </Progress>
                          </div>
                        </div>
                        <Badge className={cn(
                          "border-none px-6 py-1.5 rounded-full font-black text-xs transition-all",
                          isClaimed ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-400"
                        )}>
                          {isClaimed ? "CLAIMED" : "LOCKED"}
                        </Badge>
                      </div>
                    </Card>
                  )
                })}
              </div>
            </section>

            {/* 5. Streak Tip */}
            <AnimatePresence>
              {showMascotTip && (
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  className="bg-indigo-600 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl"
                >
                  <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                    <div className="h-24 w-24 bg-white/20 rounded-[2rem] flex items-center justify-center backdrop-blur-md shrink-0">
                      <Sparkles className="h-12 w-12 text-white animate-spin-slow" />
                    </div>
                    <div className="flex-1 text-center md:text-left space-y-2">
                      <h3 className="text-2xl font-black">Pro Tip from Sparky!</h3>
                      <p className="text-lg font-medium opacity-90 leading-relaxed">
                        Setting a daily schedule in the <span className="font-black underline decoration-indigo-300">Mission Planner</span> is the easiest way to protect your streak. Explorers who plan ahead are 3x more likely to reach a 30-day streak!
                      </p>
                    </div>
                    <Button 
                      variant="ghost" 
                      className="text-white hover:bg-white/10 rounded-full h-12 w-12 p-0 shrink-0"
                      onClick={() => setShowMascotTip(false)}
                    >
                      <X className="h-6 w-6" />
                    </Button>
                  </div>
                  <div className="absolute -bottom-12 -right-12 h-64 w-64 bg-white/10 rounded-full blur-3xl" />
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}

import { X } from "lucide-react"
