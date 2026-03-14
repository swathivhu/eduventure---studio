"use client"

import React, { useState, useEffect, useMemo } from "react"
import { useRouter } from "next/navigation"
import { doc, collection } from "firebase/firestore"
import { useUser, useFirestore, useDoc, useCollection } from "@/firebase"

import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"

import {
  Sparkles,
  Calendar,
  Zap,
  Loader2,
  Flame,
  ChevronRight
} from "lucide-react"

import Link from "next/link"
import Image from "next/image"

import { MissionPanel } from "@/components/mission/mission-panel"
import { NotificationBell } from "@/components/notifications/notification-bell"
import { MascotCharacter } from "@/components/mascot/mascot-character"
import { cn } from "@/lib/utils"

import { motion } from "framer-motion"

const DEFAULT_MISSIONS = [
  { id: "def-1", type: "Video Lesson", title: "The Physics of Skateboarding", img: "https://picsum.photos/seed/skate/400/300", xp: "+150 XP" },
  { id: "def-2", type: "Quiz Challenge", title: "Ancient Rome Trivia", img: "https://picsum.photos/seed/rome/400/300", xp: "+200 XP" },
  { id: "def-3", type: "Curiosity Task", title: "Why is the Sky Blue?", img: "https://picsum.photos/seed/sky/400/300", xp: "+100 XP" },
  { id: "def-4", type: "Learning Game", title: "Math Dragon Battle", img: "https://picsum.photos/seed/dragon/400/300", xp: "+250 XP" },
]

export default function Dashboard() {
  const { user, loading: authLoading } = useUser()
  const db = useFirestore()
  const router = useRouter()
  const [missionOpen, setMissionOpen] = useState(false)

  const userRef = useMemo(() => user ? doc(db, "users", user.uid) : null, [user, db])
  const { data: profile, loading: profileLoading } = useDoc(userRef as any)

  const missionsQuery = useMemo(() => collection(db, "missions"), [db])
  const { data: dbMissions } = useCollection(missionsQuery)

  useEffect(() => {
    if (authLoading) return
    if (!user) {
      router.replace("/login")
      return
    }
    if (profileLoading) return
    if (profile && profile.onboardingComplete !== true) {
      router.replace("/onboarding")
      return
    }
  }, [user, authLoading, profile, profileLoading, router])

  const displayMissions = useMemo(() => {
    if (dbMissions && dbMissions.length > 0) return dbMissions
    return DEFAULT_MISSIONS
  }, [dbMissions])

  if (authLoading || profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#E8F1F8]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    )
  }

  if (!user || !profile) return null

  const lastActiveDate = profile?.lastActiveDate ? new Date(profile.lastActiveDate) : null
  const today = new Date()

  const isActiveToday =
    lastActiveDate &&
    lastActiveDate.getDate() === today.getDate() &&
    lastActiveDate.getMonth() === today.getMonth() &&
    lastActiveDate.getFullYear() === today.getFullYear()

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-20 items-center justify-between px-6 border-b bg-white/70 backdrop-blur-md sticky top-0 z-20">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <Avatar className="h-10 w-10 border-2 border-primary shadow">
                <AvatarImage src={profile.avatarUrl} />
                <AvatarFallback>E</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-lg font-black text-foreground">
                  Welcome back, {profile.displayName}! 🚀
                </h1>
                <p className="text-xs font-bold text-muted-foreground uppercase">
                  {profile.learningMode}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 md:gap-6">
              <Link href="/streak" className={cn(
                "hidden sm:flex items-center gap-2 px-4 py-2 rounded-2xl font-black border transition-all hover:scale-105",
                isActiveToday ? "bg-orange-100 text-orange-700 border-orange-200" : "bg-slate-100 text-slate-500 border-slate-200 grayscale"
              )}>
                <Flame className={cn("h-5 w-5", isActiveToday ? "text-orange-500 fill-orange-500" : "text-slate-400")} />
                <span>{profile.streak || 0}</span>
              </Link>
              
              <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-xl font-black">
                <Zap className="h-5 w-5 text-yellow-500 fill-yellow-500 animate-pulse" />
                <span>{profile.xp || 0} XP</span>
              </div>
              <NotificationBell />
            </div>
          </header>

          <main className="p-8 space-y-12 max-w-7xl mx-auto">
            {/* HERO - Set overflow-visible to ensure mascot is seen */}
            <section className="relative rounded-[40px] bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 text-white p-12 shadow-2xl min-h-[400px] flex items-center overflow-visible">
              <div className="relative z-10 space-y-6 flex-1">
                <Badge className="bg-white/20 text-white border-none font-black px-6 py-2 rounded-full">
                  ACTIVE QUEST
                </Badge>
                <h2 className="text-5xl font-black max-w-2xl leading-tight tracking-tight">
                  Your Journey Continues...
                </h2>
                <p className="opacity-90 max-w-md text-lg font-medium">
                  Complete today's missions to unlock the Space Pioneer badge.
                </p>
                <Button
                  onClick={() => setMissionOpen(true)}
                  className="bg-white text-primary hover:bg-yellow-300 font-black rounded-2xl px-10 py-6 text-lg transition-transform hover:scale-105 shadow-xl"
                >
                  Launch Mission 🚀
                </Button>
              </div>

              {/* SPARK THE OWL - Absolute positioned with high z-index and forced visibility */}
              <div className="absolute right-10 bottom-10 z-[100] transform translate-y-4">
                <MascotCharacter 
                  state={isActiveToday ? "celebrate" : "wave"}
                  size="xl"
                  message={isActiveToday ? `You're on fire, ${profile.displayName}!` : "Ready for a new adventure?"}
                />
              </div>
            </section>

            {/* STREAK OVERVIEW */}
            <Card className="rounded-[40px] shadow-xl p-8 bg-white relative overflow-hidden">
              <div className="flex flex-col md:flex-row items-center gap-10">
                <div className="shrink-0 scale-110">
                  <MascotCharacter 
                    state={isActiveToday ? "happy" : "thinking"}
                    message={isActiveToday ? "Perfect consistency!" : "Keep the spark alive!"}
                    size="lg"
                  />
                </div>
                <div className="flex-1 text-center md:text-left space-y-4 w-full">
                  <h3 className="text-4xl font-black text-foreground">
                    {profile.streak || 0} Day Streak 🔥
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-black uppercase tracking-widest text-muted-foreground">
                      <span>Daily Activity Goal</span>
                      <span>{isActiveToday ? "Mission Clear" : "In Progress"}</span>
                    </div>
                    <Progress
                      value={isActiveToday ? 100 : 0}
                      className="h-4 rounded-full bg-slate-100"
                    />
                  </div>
                  <Button
                    className="rounded-xl font-black h-12 px-8 shadow-lg shadow-primary/20"
                    asChild
                  >
                    <Link href="/streak">
                      {isActiveToday ? "Check Rewards" : "Protect My Streak"} <ChevronRight className="h-4 w-4 ml-1" />
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>

            {/* DAILY MISSIONS GRID */}
            <section className="space-y-8">
              <div className="flex justify-between items-center px-2">
                <h3 className="text-3xl font-black flex gap-3 items-center text-foreground">
                  <Calendar className="text-primary h-8 w-8" />
                  Daily Adventure Log
                </h3>
                <Link href="/planner">
                  <Button variant="ghost" className="font-black text-primary hover:bg-primary/5 rounded-xl">
                    Full Roadmap <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </Link>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {displayMissions.map((plan: any, i: number) => (
                  <Card
                    key={i}
                    className="overflow-hidden rounded-[32px] shadow-xl bg-white border-none adventure-card-hover group"
                  >
                    <div className="relative h-48">
                      <Image
                        src={plan.img || "https://picsum.photos/seed/edu/400/300"}
                        fill
                        alt={plan.title}
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <CardContent className="p-6 space-y-4">
                      <Badge variant="secondary" className="bg-primary/5 text-primary border-none font-bold uppercase text-[10px]">
                        {plan.type || "MISSION"}
                      </Badge>
                      <h4 className="font-black text-lg leading-tight text-foreground h-12 line-clamp-2">
                        {plan.title}
                      </h4>
                      <div className="flex justify-between items-center pt-2">
                        <div className="flex items-center gap-1.5 text-yellow-600 font-black text-sm bg-yellow-50 px-3 py-1 rounded-full border border-yellow-100">
                          <Zap className="h-4 w-4 fill-yellow-500" />
                          {plan.xp} XP
                        </div>
                        <Button
                          size="sm"
                          className="rounded-xl font-black h-10 px-6 shadow-md shadow-primary/20"
                        >
                          Start
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </main>

          <MissionPanel open={missionOpen} onOpenChange={setMissionOpen} />
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
