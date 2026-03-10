
"use client"

import React, { useState, useEffect, useMemo } from "react"
import { useRouter } from "next/navigation"
import { doc, collection, query, limit } from "firebase/firestore"
import { useUser, useFirestore, useDoc, useCollection } from "@/firebase"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Flame,
  Rocket,
  Gamepad2,
  MessageSquare,
  Lightbulb,
  Map as MapIcon,
  Video,
  Sparkles,
  Calendar,
  ChevronRight,
  Palette,
  Star,
  Target,
  Zap,
  TrendingUp,
  Loader2,
  Trophy,
  ArrowRight
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { MissionPanel } from "@/components/mission/mission-panel"
import { NotificationBell } from "@/components/notifications/notification-bell"

const DEFAULT_MISSIONS = [
  { id: "def-1", type: "Video Lesson", title: "The Physics of Skateboarding", icon: Video, color: "bg-blue-500", img: "https://picsum.photos/seed/skate/400/300", xp: "+150 XP" },
  { id: "def-2", type: "Quiz Challenge", title: "Ancient Rome Trivia", icon: Gamepad2, color: "bg-purple-500", img: "https://picsum.photos/seed/rome/400/300", xp: "+200 XP" },
  { id: "def-3", type: "Curiosity Task", title: "Why is the Sky Blue?", icon: Lightbulb, color: "bg-orange-500", img: "https://picsum.photos/seed/sky/400/300", xp: "+100 XP" },
  { id: "def-4", type: "Learning Game", title: "Math Dragon Battle", icon: Zap, color: "bg-green-500", img: "https://picsum.photos/seed/dragon/400/300", xp: "+250 XP" },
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
        <div className="text-center space-y-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
          <p className="font-black text-primary animate-pulse">Loading your learning adventure...</p>
        </div>
      </div>
    )
  }

  if (!user || !profile) return null

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-20 items-center justify-between px-6 border-b bg-white/70 backdrop-blur-md sticky top-0 z-20">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 border-2 border-primary shadow-sm">
                  <AvatarImage src={profile.avatarUrl || "https://picsum.photos/seed/student-1/100/100"} />
                  <AvatarFallback>{profile.displayName?.charAt(0) || "E"}</AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-lg font-black text-foreground leading-none">Welcome back, {profile.displayName || "Explorer"}! 🚀</h1>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{profile.learningMode || "Ready for today's adventure?"}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 md:gap-6">
              <Link href="/streak" className="hidden sm:flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-2xl font-black border border-orange-200 hover:bg-orange-200 transition-colors">
                <Flame className="h-5 w-5 fill-orange-500 animate-pulse" />
                <span>{profile.streak || 0} Day Streak</span>
              </Link>
              <div className="hidden md:flex items-center gap-2 bg-yellow-100 text-yellow-700 px-4 py-2 rounded-2xl font-black border border-yellow-200">
                <Zap className="h-5 w-5 fill-yellow-500 text-yellow-600" />
                <span>{profile.xp?.toLocaleString() || 0} XP</span>
              </div>
              <NotificationBell />
            </div>
          </header>

          <main className="p-6 md:p-10 space-y-12 max-w-7xl mx-auto animate-in fade-in duration-700 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Hero Banner */}
              <section className="lg:col-span-2 relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-primary via-primary to-accent p-8 md:p-12 text-white shadow-2xl border-4 border-white/20">
                <div className="relative z-10 space-y-6">
                  <Badge className="bg-white/20 text-white border-none px-6 py-2 rounded-full font-black uppercase tracking-widest text-xs">Active Quest: Mars Colonization</Badge>
                  <h2 className="text-4xl md:text-6xl font-black tracking-tighter">Your Journey Continues...</h2>
                  <p className="text-lg opacity-90 font-medium max-w-md">Complete today's missions to unlock the <span className="text-accent italic"> "Space Pioneer"</span> badge!</p>
                  <Button className="bg-white text-primary hover:bg-accent hover:text-white font-black rounded-2xl h-14 px-10 text-lg shadow-xl" onClick={() => setMissionOpen(true)}>Launch Mission</Button>
                </div>
              </section>

              {/* Streak Widget */}
              <Card className="rounded-[3rem] border-none shadow-xl bg-white p-8 flex flex-col justify-between items-center text-center space-y-4">
                <div className="space-y-2">
                  <div className="h-20 w-20 bg-orange-100 rounded-[2rem] flex items-center justify-center mx-auto">
                    <Flame className="h-10 w-10 text-orange-500 fill-orange-500" />
                  </div>
                  <h3 className="text-2xl font-black">{profile.streak || 0} Day Streak!</h3>
                  <p className="text-sm font-bold text-muted-foreground">You're doing great, {profile.displayName}! One more lesson to keep the fire alive.</p>
                </div>
                <Button variant="outline" className="w-full rounded-xl font-black border-orange-200 text-orange-600 hover:bg-orange-50" asChild>
                  <Link href="/streak">View Rewards <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </Card>
            </div>

            <section className="space-y-8">
              <h3 className="text-3xl font-black flex items-center gap-4 text-foreground"><Calendar className="h-8 w-8 text-primary" /> Daily Learning Adventure</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {displayMissions.slice(0, 4).map((plan: any, i: number) => (
                  <Card key={plan.id || i} className="overflow-hidden rounded-[2.5rem] shadow-xl bg-white group hover:-translate-y-2 transition-transform cursor-pointer">
                    <div className="relative h-44">
                      <Image src={plan.img} fill alt={plan.title} className="object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <CardContent className="p-6 space-y-4">
                      <h4 className="text-xl font-black leading-tight h-12 line-clamp-2">{plan.title}</h4>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-black text-primary">{plan.xp}</span>
                        <Button size="sm" className="rounded-xl font-black">Play</Button>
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
