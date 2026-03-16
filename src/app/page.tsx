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
  Calendar,
  Zap,
  Loader2,
  Flame,
  ChevronRight
} from "lucide-react"

import Link from "next/link"

import { MissionPanel } from "@/components/mission/mission-panel"
import { NotificationBell } from "@/components/notifications/notification-bell"
import { MascotCharacter } from "@/components/mascot/mascot-character"
import { cn } from "@/lib/utils"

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
  const [isActiveToday, setIsActiveToday] = useState(false)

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

    if (profile?.lastActiveDate) {
      const lastActiveDate = new Date(profile.lastActiveDate)
      const today = new Date()

      const sameDay =
        lastActiveDate.getDate() === today.getDate() &&
        lastActiveDate.getMonth() === today.getMonth() &&
        lastActiveDate.getFullYear() === today.getFullYear()

      setIsActiveToday(sameDay)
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

  return (

    <SidebarProvider>

      <div className="flex min-h-screen w-full bg-slate-50">

        <AppSidebar />

        <SidebarInset>

          {/* HEADER */}

          <header className="flex h-20 items-center justify-between px-6 border-b bg-white/70 backdrop-blur-md sticky top-0 z-20">

            <div className="flex items-center gap-4">

              <SidebarTrigger />

              <Avatar className="h-10 w-10 border-2 border-primary shadow">
                <AvatarImage src={profile.avatarUrl || "/avatars/avatar1.jpg"} />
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

            <div className="flex items-center gap-6">

              <Link
                href="/streak"
                className={cn(
                  "hidden sm:flex items-center gap-2 px-4 py-2 rounded-2xl font-black border transition",
                  isActiveToday
                    ? "bg-orange-100 text-orange-700 border-orange-200"
                    : "bg-slate-100 text-slate-500 border-slate-200 grayscale"
                )}
              >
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

          {/* MAIN */}

          <main className="p-8 space-y-12 max-w-7xl mx-auto">

            {/* HERO */}

            <section className="relative rounded-[40px] bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 text-white p-12 shadow-2xl min-h-[400px] flex items-center">

              <div className="space-y-6 flex-1 pr-40">

                <Badge className="bg-white/20 text-white border-none font-black px-6 py-2 rounded-full">
                  ACTIVE QUEST
                </Badge>

                <h2 className="text-5xl font-black">
                  Your Journey Continues...
                </h2>

                <p className="opacity-90 max-w-md text-lg">
                  Complete today's missions to unlock the Space Pioneer badge.
                </p>

                <Button
                  onClick={() => setMissionOpen(true)}
                  className="bg-white text-primary hover:bg-yellow-300 font-black rounded-2xl px-10 py-6 text-lg"
                >
                  Launch Mission 🚀
                </Button>

              </div>

              {/* OWL MASCOT */}

              <div className="absolute right-12 bottom-12 z-50">

                <MascotCharacter
                  state={isActiveToday ? "celebrate" : "wave"}
                  size="lg"
                  message={
                    isActiveToday
                      ? `You're on fire, ${profile.displayName}!`
                      : "Ready for a new adventure?"
                  }
                />

              </div>

            </section>

            {/* STREAK */}

            <Card className="rounded-[40px] shadow-xl p-8 bg-white">

              <div className="flex flex-col md:flex-row items-center gap-10">

                <MascotCharacter
                  state={isActiveToday ? "happy" : "thinking"}
                  size="md"
                />

                <div className="flex-1 space-y-4">

                  <h3 className="text-4xl font-black">
                    {profile.streak || 0} Day Streak 🔥
                  </h3>

                  <Progress
                    value={isActiveToday ? 100 : 0}
                    className="h-4"
                  />

                  <Button asChild className="rounded-xl font-black">

                    <Link href="/streak">
                      {isActiveToday ? "Check Rewards" : "Protect My Streak"}
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>

                  </Button>

                </div>

              </div>

            </Card>

          </main>

          <MissionPanel open={missionOpen} onOpenChange={setMissionOpen} />

        </SidebarInset>

      </div>

    </SidebarProvider>
  )
}