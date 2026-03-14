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
                <h1 className="text-lg font-black">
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
            {/* HERO */}
            {/* Removed overflow-hidden to allow Mascot speech bubble visibility */}
            <section className="relative rounded-[40px] bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 text-white p-12 shadow-2xl min-h-[400px] flex items-center">
              <motion.div
                animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
                transition={{ duration: 15, repeat: Infinity }}
                className="absolute inset-0 opacity-30"
              />
              <div className="relative z-10 space-y-6 flex-1">
                <Badge className="bg-white/20 text-white border-none font-black px-6 py-2 rounded-full">
                  ACTIVE QUEST
                </Badge>
                <h2 className="text-5xl font-black max-w-2xl leading-tight">
                  Your Journey Continues...
                </h2>
                <p className="opacity-90 max-w-md text-lg">
                  Complete today's missions to unlock the Space Pioneer badge.
                </p>
                <Button
                  onClick={() => setMissionOpen(true)}
                  className="bg-white text-primary hover:bg-yellow-300 font-black rounded-2xl px-10 py-6 text-lg transition-transform hover:scale-105"
                >
                  Launch Mission 🚀
                </Button>
              </div>

              {/* DYNAMIC MASCOT - Positioned absolutely within the hero section */}
              <div className="absolute right-4 md:right-12 bottom-4 z-50">
                <MascotCharacter 
                  state="wave"
                  size="lg"
                  message={isActiveToday ? `You're on fire today, ${profile.displayName}!` : "Ready for a new adventure?"}
                />
              </div>
            </section>

            {/* STREAK */}
            <Card className="rounded-[40px] shadow-xl p-8 bg-white relative overflow-hidden">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="shrink-0">
                  <MascotCharacter 
                    state={isActiveToday ? "celebrate" : "thinking"}
                    message={isActiveToday ? "Your brain is on fire!" : "Let's keep that streak alive!"}
                    size="lg"
                  />
                </div>
                <div className="flex-1 text-center md:text-left space-y-4 w-full">
                  <h3 className="text-3xl font-black">
                    {profile.streak || 0} Day Streak 🔥
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-black uppercase tracking-widest text-muted-foreground">
                      <span>Daily Mission Status</span>
                      <span>{isActiveToday ? "Complete" : "Incomplete"}</span>
                    </div>
                    <Progress
                      value={isActiveToday ? 100 : 0}
                      className="h-4 rounded-full"
                    />
                  </div>
                  <Button
                    className="rounded-xl font-black"
                    asChild
                  >
                    <Link href="/streak">
                      {isActiveToday ? "View Milestones" : "Protect My Streak"} <ChevronRight className="h-4 w-4 ml-1" />
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>

            {/* DAILY MISSIONS */}
            <section className="space-y-8">
              <div className="flex justify-between items-center">
                <h3 className="text-3xl font-black flex gap-3 items-center">
                  <Calendar className="text-primary" />
                  Daily Learning Adventure
                </h3>
                <Link href="/planner">
                  <Button variant="ghost" className="font-black">
                    View Roadmap <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </Link>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {displayMissions.map((plan: any, i: number) => (
                  <Card
                    key={i}
                    className="overflow-hidden rounded-[32px] shadow-xl bg-white hover:-translate-y-2 transition-all hover:shadow-2xl group"
                  >
                    <div className="relative h-44">
                      <Image
                        src={plan.img || "https://picsum.photos/seed/edu/400/300"}
                        fill
                        alt={plan.title}
                        className="object-cover group-hover:scale-110 transition"
                      />
                    </div>
                    <CardContent className="p-6 space-y-4">
                      <h4 className="font-black text-lg">
                        {plan.title}
                      </h4>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-1 text-yellow-500 font-black">
                          <Zap className="h-4 w-4 fill-yellow-500" />
                          {plan.xp}
                        </div>
                        <Button
                          size="sm"
                          className="rounded-xl font-black"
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
