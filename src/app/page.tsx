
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
  Trophy
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { MissionPanel } from "@/components/mission/mission-panel"
import { NotificationBell } from "@/components/notifications/notification-bell"

// Default data fallbacks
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

  // Profile data
  const userRef = useMemo(() => user ? doc(db, "users", user.uid) : null, [user, db])
  const { data: profile, loading: profileLoading } = useDoc(userRef as any)

  // Secondary dashboard data
  const missionsQuery = useMemo(() => collection(db, "missions"), [db])
  const { data: dbMissions, loading: missionsLoading } = useCollection(missionsQuery)

  const videosQuery = useMemo(() => query(collection(db, "videos"), limit(3)), [db])
  const { data: dbVideos } = useCollection(videosQuery)

  useEffect(() => {
    // 1. Wait until Auth is settled
    if (authLoading) return

    // 2. If no user, redirect to login
    if (!user) {
      router.push("/login")
      return
    }

    // 3. User exists, wait until Profile is settled
    if (profileLoading) return

    // 4. Check onboarding status
    // If profile is null (doc doesn't exist) or onboardingComplete is not true
    if (!profile || profile.onboardingComplete !== true) {
      router.push("/onboarding")
    }
  }, [user, authLoading, profile, profileLoading, router])

  const displayMissions = useMemo(() => {
    if (dbMissions && dbMissions.length > 0) return dbMissions
    return DEFAULT_MISSIONS
  }, [dbMissions])

  // Show loading screen while auth or profile is unsettled
  if (authLoading || (user && profileLoading)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#E8F1F8]">
        <div className="text-center space-y-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
          <p className="font-black text-primary animate-pulse">Scanning Explorer Frequency...</p>
        </div>
      </div>
    )
  }

  // Prevent rendering main content if we're about to redirect
  if (!user || !profile || profile.onboardingComplete !== true) return null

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
                  <h1 className="text-lg font-black text-foreground leading-none">Welcome back, {profile.displayName || 'Explorer'}! 🚀</h1>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{profile.learningMode || 'Ready for today\'s adventure?'}</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 md:gap-6">
              <div className="hidden sm:flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-2xl font-black border border-orange-200">
                <Flame className="h-5 w-5 fill-orange-500 animate-pulse" />
                <span>{profile.streak || 0} Day Streak</span>
              </div>
              <div className="hidden md:flex items-center gap-2 bg-yellow-100 text-yellow-700 px-4 py-2 rounded-2xl font-black border border-yellow-200">
                <Zap className="h-5 w-5 fill-yellow-500 text-yellow-600" />
                <span>{profile.xp?.toLocaleString() || 0} XP</span>
              </div>
              <NotificationBell />
            </div>
          </header>

          <main className="p-6 md:p-10 space-y-12 max-w-7xl mx-auto animate-in fade-in duration-700 w-full">
            <section className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-primary via-primary to-accent p-8 md:p-12 text-white shadow-2xl border-4 border-white/20 group">
              <div className="relative z-10 max-w-2xl space-y-6">
                <Badge variant="secondary" className="bg-white/20 text-white border-none px-6 py-2 backdrop-blur-md rounded-full font-black uppercase tracking-widest text-xs">
                  Active Quest: Mars Colonization
                </Badge>
                <h2 className="text-4xl md:text-6xl font-black font-headline tracking-tighter leading-none">
                  Your Journey Continues...
                </h2>
                <p className="text-lg md:text-xl opacity-90 font-medium max-w-md">
                  Complete today's missions to unlock the <span className="text-accent italic">"Space Pioneer"</span> badge!
                </p>
                <div className="flex wrap gap-4 pt-2">
                  <Button 
                    className="bg-white text-primary hover:bg-accent hover:text-white font-black rounded-2xl h-14 px-10 text-lg shadow-xl shadow-black/10 transition-all active:scale-95"
                    onClick={() => setMissionOpen(true)}
                  >
                    Launch Mission
                  </Button>
                </div>
              </div>
              <div className="absolute right-0 bottom-0 top-0 w-1/3 hidden lg:block opacity-20 group-hover:opacity-40 transition-opacity">
                <Rocket className="w-full h-full p-12 rotate-12" />
              </div>
            </section>

            {/* Daily Adventure Section */}
            <section className="space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="text-3xl font-black flex items-center gap-4 text-foreground">
                  <Calendar className="h-8 w-8 text-primary" /> Daily Learning Adventure
                </h3>
                {missionsLoading && <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {displayMissions.slice(0, 4).map((plan: any, i: number) => (
                  <Card key={plan.id || i} className="group overflow-hidden rounded-[2.5rem] border-none shadow-xl adventure-card-hover bg-white">
                    <div className="relative h-44">
                      <Image 
                        src={plan.img || plan.imageUrl || "https://picsum.photos/seed/edu/400/300"} 
                        fill 
                        alt={plan.title} 
                        className="object-cover transition-transform duration-700 group-hover:scale-110" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4">
                        <Badge className={`${plan.color || 'bg-primary'} text-white border-none font-black px-3 py-1 rounded-full text-[10px]`}>
                          {plan.type}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-6 space-y-4">
                      <h4 className="text-xl font-black leading-tight group-hover:text-primary transition-colors h-12 line-clamp-2">{plan.title}</h4>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-black text-primary">{plan.xp || '+100 XP'}</span>
                        <Button size="sm" className="rounded-xl font-black h-9 px-4 bg-primary/10 text-primary hover:bg-primary hover:text-white border-none">
                          Play
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <Card className="lg:col-span-2 rounded-[2.5rem] border-none shadow-xl bg-white p-8 space-y-8 overflow-hidden relative">
                <div className="flex items-center justify-between relative z-10">
                  <div className="space-y-1">
                    <h3 className="text-2xl font-black text-foreground flex items-center gap-2">
                      <Target className="h-6 w-6 text-primary" /> Subject Mastery
                    </h3>
                    <p className="text-muted-foreground font-bold text-sm italic">You’re leveling up your knowledge!</p>
                  </div>
                  <div className="h-14 w-14 bg-primary/10 rounded-2xl flex items-center justify-center">
                    <TrendingUp className="h-7 w-7 text-primary" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                  {[
                    { subject: "Math", progress: 85, color: "bg-blue-500", icon: Zap },
                    { subject: "Science", progress: 62, color: "bg-green-500", icon: Sparkles },
                    { subject: "History", progress: 45, color: "bg-orange-500", icon: MapIcon },
                    { subject: "Tech", progress: 92, color: "bg-purple-500", icon: Rocket },
                  ].map((item) => (
                    <div key={item.subject} className="space-y-3 p-4 bg-muted/30 rounded-3xl border border-muted">
                      <div className="flex justify-between items-center font-black">
                        <span className="flex items-center gap-2 text-sm">
                          <item.icon className={`h-4 w-4 ${item.color.replace('bg-', 'text-')}`} />
                          {item.subject}
                        </span>
                        <span className="text-xs text-muted-foreground">{item.progress}%</span>
                      </div>
                      <div className="h-3 w-full bg-white rounded-full overflow-hidden shadow-inner border border-muted">
                        <div className={`h-full ${item.color} transition-all duration-1000 ease-out rounded-full`} style={{ width: `${item.progress}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-12 translate-x-12 blur-3xl" />
              </Card>

              <Card className="rounded-[2.5rem] border-none shadow-xl bg-white p-8">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-black flex items-center gap-2 text-foreground">
                    <Trophy className="h-6 w-6 text-yellow-500" /> Milestones
                  </h3>
                  <Badge variant="outline" className="border-yellow-200 text-yellow-700 font-bold bg-yellow-50">{profile.missionsCompleted || 0} Won</Badge>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { id: 1, title: "Explorer", icon: Star, color: "bg-blue-100 text-blue-600" },
                    { id: 2, title: "Speedster", icon: Zap, color: "bg-yellow-100 text-yellow-600" },
                    { id: 3, title: "Brainiac", icon: Sparkles, color: "bg-purple-100 text-purple-600" },
                    { id: 4, title: "Legend", icon: Trophy, color: "bg-orange-100 text-orange-600" },
                  ].map((badge) => (
                    <div key={badge.id} className="group relative flex flex-col items-center gap-2 p-4 rounded-3xl hover:bg-muted/50 transition-all border border-transparent hover:border-muted cursor-default">
                      <div className={`h-16 w-16 rounded-2xl flex items-center justify-center shadow-md transition-transform group-hover:scale-110 ${badge.color}`}>
                        <badge.icon className="h-8 w-8" />
                      </div>
                      <span className="text-[10px] font-black uppercase text-center text-muted-foreground tracking-widest">{badge.title}</span>
                    </div>
                  ))}
                </div>
                <Button variant="ghost" asChild className="w-full mt-6 rounded-2xl font-black text-primary gap-2 hover:bg-primary/5">
                  <Link href="/achievements">View All Trophy Case <ChevronRight className="h-4 w-4" /></Link>
                </Button>
              </Card>
            </div>

            <section className="space-y-8 pt-6 pb-12">
              <h3 className="text-3xl font-black flex items-center gap-4 text-foreground">
                <Sparkles className="h-8 w-8 text-accent animate-spin-slow" /> Quick Access Learning Hub
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {[
                  { title: "AI Study Buddy", icon: MessageSquare, href: "/study-buddy", color: "bg-blue-500" },
                  { title: "Learning Hub", icon: Video, href: "/learning", color: "bg-teal-500" },
                  { title: "Quiz Arena", icon: Gamepad2, href: "/games", color: "bg-purple-500" },
                  { title: "Treasure Hunt", icon: MapIcon, href: "/treasure-hunt", color: "bg-orange-500" },
                  { title: "Curiosity Box", icon: Lightbulb, href: "/refiner", color: "bg-pink-500" },
                  { title: "Art Studio", icon: Palette, href: "/art-studio", color: "bg-indigo-500" },
                ].map((item) => (
                  <Link href={item.href} key={item.title} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <Card className="h-full rounded-[2.5rem] border-none shadow-lg hover:shadow-2xl adventure-card-hover group cursor-pointer overflow-hidden text-center p-6 bg-white flex flex-col items-center justify-center gap-3">
                      <div className={`h-16 w-16 rounded-[1.5rem] ${item.color} flex items-center justify-center text-white group-hover:rotate-12 group-hover:scale-110 transition-all shadow-xl shadow-black/5`}>
                        <item.icon className="h-8 w-8" />
                      </div>
                      <h4 className="font-black text-sm text-foreground tracking-tight leading-tight">{item.title}</h4>
                    </Card>
                  </Link>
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
