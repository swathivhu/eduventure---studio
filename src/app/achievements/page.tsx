"use client"

import React from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Trophy, 
  Star, 
  Flame, 
  BookOpen, 
  Target, 
  Zap, 
  Award, 
  Calendar, 
  ChevronRight,
  TrendingUp,
  BarChart3,
  CheckCircle2,
  Medal,
  Rocket,
  ArrowUpCircle
} from "lucide-react"
import { 
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts"

const weeklyData = [
  { day: 'Mon', xp: 450 },
  { day: 'Tue', xp: 300 },
  { day: 'Wed', xp: 600 },
  { day: 'Thu', xp: 400 },
  { day: 'Fri', xp: 900 },
  { day: 'Sat', xp: 200 },
  { day: 'Sun', xp: 150 },
]

const subjectMastery = [
  { subject: 'Math', level: 60, color: 'bg-blue-500', icon: Zap },
  { subject: 'Science', level: 80, color: 'bg-green-500', icon: Target },
  { subject: 'English', level: 45, color: 'bg-orange-500', icon: BookOpen },
  { subject: 'Technology', level: 92, color: 'bg-purple-500', icon: BarChart3 },
]

const badges = [
  { id: 1, title: "Quiz Champion", desc: "Won 10 Science Quizzes", date: "Oct 12", icon: Trophy, color: "text-yellow-600 bg-yellow-100" },
  { id: 2, title: "Science Explorer", desc: "Completed 5 Nature Modules", date: "Oct 10", icon: Star, color: "text-blue-600 bg-blue-100" },
  { id: 3, title: "Streak Master", desc: "A Week of Learning", date: "Today", icon: Flame, color: "text-orange-600 bg-orange-100" },
  { id: 4, title: "Puzzle Solver", desc: "Solved 20 Math Puzzles", date: "Oct 05", icon: Zap, color: "text-purple-600 bg-purple-100" },
  { id: 5, title: "Treasure Hunter", desc: "Cosmic Discovery Quest", date: "Oct 02", icon: Medal, color: "text-red-600 bg-red-100" },
  { id: 6, title: "Grand Scholar", desc: "Level 10 Reached", date: "Sep 28", icon: Award, color: "text-accent bg-accent/10" },
]

const timelineData = [
  { title: "Completed 'Solar System Video'", date: "Today", icon: CheckCircle2, color: "text-green-500 bg-green-50" },
  { title: "Won 'Science Quiz Challenge'", date: "Yesterday", icon: Trophy, color: "text-yellow-500 bg-yellow-50" },
  { title: "Unlocked Badge 'Puzzle Master'", date: "3 Days Ago", icon: Award, color: "text-purple-500 bg-purple-50" },
]

export default function AchievementsPage() {
  const currentXP = 2450
  const nextLevelXP = 3000
  const progressPercent = (currentXP / nextLevelXP) * 100

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-[#f8fafc] w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-bold text-primary flex items-center gap-2">
                <Trophy className="h-6 w-6" /> Achievements & Progress
              </h1>
            </div>
          </header>

          <main className="p-6 md:p-10 max-w-7xl mx-auto space-y-12 w-full">
            {/* 1. Hero / Progress Overview */}
            <section className="space-y-6">
              <div className="text-center space-y-4">
                <Badge variant="secondary" className="bg-primary/10 text-primary border-none px-6 py-2 rounded-full font-black uppercase tracking-widest text-xs">
                  Your Learning Odyssey
                </Badge>
                <h2 className="text-4xl md:text-6xl font-black text-foreground font-headline tracking-tight">
                  Celebrate every <span className="text-primary italic">learning victory!</span> 🏆
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { label: "Level", value: "12", icon: Rocket, color: "text-blue-500", bg: "bg-blue-50" },
                  { label: "XP Points", value: "2,450", icon: Zap, color: "text-yellow-500", bg: "bg-yellow-50" },
                  { label: "Streak", value: "7 Days", icon: Flame, color: "text-orange-500", bg: "bg-orange-50" },
                  { label: "Missions", value: "18", icon: Target, color: "text-accent", bg: "bg-accent/10" },
                ].map((stat, i) => (
                  <Card key={i} className="rounded-3xl border-none shadow-xl adventure-card-hover p-8 text-center bg-white group">
                    <div className={`mx-auto h-16 w-16 rounded-[1.5rem] ${stat.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <stat.icon className={`h-8 w-8 ${stat.color} ${stat.label === 'Streak' ? 'animate-pulse' : ''}`} />
                    </div>
                    <p className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-1">{stat.label}</p>
                    <h4 className="text-3xl font-black">{stat.value}</h4>
                  </Card>
                ))}
              </div>

              <Card className="rounded-[3rem] border-none shadow-2xl bg-gradient-to-br from-primary to-accent text-white p-10 overflow-hidden relative">
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                  <div className="space-y-4 flex-1">
                    <div className="flex items-center gap-3">
                      <ArrowUpCircle className="h-8 w-8 text-white animate-bounce" />
                      <h3 className="text-3xl font-black">Next Level: 13</h3>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between font-black text-sm uppercase tracking-widest">
                        <span>XP Progress</span>
                        <span>{currentXP} / {nextLevelXP} XP</span>
                      </div>
                      <Progress value={progressPercent} className="h-6 bg-white/20 rounded-full border-4 border-white/20" />
                    </div>
                  </div>
                  <div className="hidden md:flex h-32 w-32 bg-white/20 rounded-[2.5rem] items-center justify-center backdrop-blur-md border-2 border-white/30 rotate-12">
                    <Medal className="h-16 w-16 text-white" />
                  </div>
                </div>
                <div className="absolute -bottom-12 -right-12 h-64 w-64 bg-white/10 rounded-full blur-3xl" />
              </Card>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* 2. Subject Progress Tracker */}
              <Card className="rounded-[3rem] border-none shadow-xl bg-white p-10 space-y-8">
                <h3 className="text-2xl font-black flex items-center gap-3">
                  <BarChart3 className="h-7 w-7 text-primary" /> Subject Mastery
                </h3>
                <div className="space-y-8">
                  {subjectMastery.map((item) => (
                    <div key={item.subject} className="space-y-3">
                      <div className="flex justify-between items-center font-black">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-xl ${item.color} text-white shadow-lg`}>
                            <item.icon className="h-5 w-5" />
                          </div>
                          <span className="text-lg">{item.subject}</span>
                        </div>
                        <span className="text-muted-foreground">{item.level}%</span>
                      </div>
                      <div className="h-4 w-full bg-muted rounded-full overflow-hidden shadow-inner border border-white">
                        <div 
                          className={`h-full ${item.color} transition-all duration-1000 ease-out rounded-full shadow-lg`} 
                          style={{ width: `${item.level}%` }} 
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* 3. Weekly Activity Chart */}
              <Card className="rounded-[3rem] border-none shadow-xl bg-white p-10">
                <h3 className="text-2xl font-black flex items-center gap-3 mb-8">
                  <TrendingUp className="h-7 w-7 text-accent" /> Learning Momentum
                </h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis 
                        dataKey="day" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 700 }}
                      />
                      <YAxis hide />
                      <Tooltip 
                        contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', padding: '16px' }}
                        cursor={{ fill: 'rgba(59, 130, 246, 0.05)' }}
                      />
                      <Bar dataKey="xp" fill="hsl(var(--primary))" radius={[12, 12, 0, 0]} barSize={40}>
                        {weeklyData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.xp > 500 ? 'hsl(var(--accent))' : 'hsl(var(--primary))'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </div>

            {/* 4. Achievement Badges Gallery */}
            <section className="space-y-8">
              <div className="flex items-center justify-between px-2">
                <h3 className="text-3xl font-black flex items-center gap-3">
                  <Medal className="h-8 w-8 text-yellow-500" /> Badge Collection
                </h3>
                <Badge variant="outline" className="border-primary/20 text-primary font-bold px-4">12 / 50 Unlocked</Badge>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
                {badges.map((badge) => (
                  <Card key={badge.id} className="group rounded-[2.5rem] border-none shadow-lg bg-white overflow-hidden text-center p-6 adventure-card-hover cursor-default">
                    <div className={`mx-auto h-20 w-20 rounded-[1.5rem] ${badge.color} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-md`}>
                      <badge.icon className="h-10 w-10" />
                    </div>
                    <h4 className="font-black text-sm leading-tight mb-1">{badge.title}</h4>
                    <p className="text-[10px] text-muted-foreground font-medium mb-3 h-8 line-clamp-2">{badge.desc}</p>
                    <div className="text-[9px] font-black uppercase tracking-widest text-primary/50">{badge.date}</div>
                  </Card>
                ))}
              </div>
            </section>

            {/* 5. Activity History / Timeline */}
            <Card className="rounded-[3rem] border-none shadow-xl bg-white p-10">
              <h3 className="text-2xl font-black flex items-center gap-3 mb-10">
                <Calendar className="h-7 w-7 text-primary" /> Journey Timeline
              </h3>
              <div className="space-y-8 relative">
                <div className="absolute left-[27px] top-2 bottom-2 w-1 bg-muted rounded-full" />
                {timelineData.map((event, i) => (
                  <div key={i} className="flex gap-8 items-center group relative z-10">
                    <div className={`h-14 w-14 rounded-2xl ${event.color} flex items-center justify-center shadow-lg transition-transform group-hover:scale-110`}>
                      <event.icon className="h-7 w-7" />
                    </div>
                    <div className="flex-1 pb-4 border-b border-muted group-last:border-none">
                      <div className="flex justify-between items-center">
                        <h4 className="font-black text-lg text-foreground">{event.title}</h4>
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{event.date}</span>
                      </div>
                      <p className="text-sm font-medium text-muted-foreground mt-1">Adventure Log entry #8{i}2</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="ghost" className="w-full mt-8 h-12 rounded-2xl text-primary font-black gap-2 hover:bg-primary/5">
                See Full Adventure History <ChevronRight className="h-4 w-4" />
              </Button>
            </Card>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
