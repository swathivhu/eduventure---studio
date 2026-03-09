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
  Medal
} from "lucide-react"
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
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
  { subject: 'Math', level: 85, color: 'bg-blue-500', icon: Zap },
  { subject: 'Science', level: 92, color: 'bg-green-500', icon: Target },
  { subject: 'English', level: 78, color: 'bg-orange-500', icon: BookOpen },
  { subject: 'Tech', level: 65, color: 'bg-purple-500', icon: BarChart3 },
]

const badges = [
  { id: 1, title: "Speed Demon", desc: "Fastest Quiz Finish", date: "Oct 12", icon: Zap, color: "text-yellow-600 bg-yellow-100" },
  { id: 2, title: "Perfect Score", desc: "100% in Science", date: "Oct 10", icon: Star, color: "text-blue-600 bg-blue-100" },
  { id: 3, title: "7-Day Warrior", desc: "A Week of Learning", date: "Today", icon: Flame, color: "text-orange-600 bg-orange-100" },
  { id: 4, title: "Word Smith", desc: "Translator Pro", date: "Oct 05", icon: BookOpen, color: "text-purple-600 bg-purple-100" },
  { id: 5, title: "Mars Hunter", desc: "Treasure Found", date: "Oct 02", icon: Trophy, color: "text-red-600 bg-red-100" },
  { id: 6, title: "Grand Scholar", desc: "Level 10 Reached", date: "Sep 28", icon: Award, color: "text-accent bg-accent/10" },
]

export default function AchievementsPage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-bold text-primary flex items-center gap-2">
                <Trophy className="h-6 w-6" /> Achievement Hall
              </h1>
            </div>
          </header>

          <main className="p-6 md:p-10 max-w-7xl mx-auto space-y-10 w-full">
            {/* 1. Hero Header */}
            <section className="text-center space-y-4">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-none px-6 py-2 rounded-full font-black uppercase tracking-widest text-xs">
                Player Profile: Alex Explorer
              </Badge>
              <h2 className="text-4xl md:text-6xl font-black text-foreground font-headline tracking-tight">
                Celebrate your <span className="text-primary italic">learning victories!</span> 🏆
              </h2>
              <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-medium">
                Every lesson completed and every quiz solved brings you closer to legendary status.
              </p>
            </section>

            {/* 2. Key Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: "Current Streak", value: "7 Days", icon: Flame, color: "text-orange-500", bg: "bg-orange-50" },
                { label: "Total XP", value: "12,450", icon: Zap, color: "text-yellow-500", bg: "bg-yellow-50" },
                { label: "Quizzes Won", value: "42", icon: Medal, color: "text-blue-500", bg: "bg-blue-50" },
                { label: "Global Rank", value: "#452", icon: TrendingUp, color: "text-accent", bg: "bg-accent/10" },
              ].map((stat, i) => (
                <Card key={i} className="rounded-3xl border-none shadow-sm adventure-card-hover p-6">
                  <div className="flex items-center gap-4">
                    <div className={`h-12 w-12 rounded-2xl ${stat.bg} flex items-center justify-center`}>
                      <stat.icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                      <h4 className="text-2xl font-black">{stat.value}</h4>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* 3. Weekly Activity Chart */}
              <Card className="lg:col-span-2 rounded-[2.5rem] border-none shadow-xl bg-white overflow-hidden">
                <CardHeader className="p-8 pb-0">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl font-black">Weekly Momentum</CardTitle>
                      <CardDescription className="font-medium">XP earned over the last 7 days</CardDescription>
                    </div>
                    <div className="bg-muted px-4 py-2 rounded-2xl flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-primary" />
                      <span className="text-sm font-bold text-primary">+12% vs last week</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="h-80 p-8 pt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                      <XAxis 
                        dataKey="day" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#888', fontSize: 12, fontWeight: 700 }}
                      />
                      <YAxis hide />
                      <Tooltip 
                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', padding: '12px' }}
                        cursor={{ fill: 'rgba(42, 140, 220, 0.05)' }}
                      />
                      <Bar dataKey="xp" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} barSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* 4. Subject Mastery */}
              <Card className="rounded-[2.5rem] border-none shadow-xl bg-white p-8">
                <h3 className="text-2xl font-black flex items-center gap-2 mb-8">
                  <Target className="h-6 w-6 text-primary" /> Subject Mastery
                </h3>
                <div className="space-y-8">
                  {subjectMastery.map((item) => (
                    <div key={item.subject} className="space-y-3">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <div className={`p-1.5 rounded-lg ${item.color} text-white`}>
                            <item.icon className="h-4 w-4" />
                          </div>
                          <span className="font-black text-sm">{item.subject}</span>
                        </div>
                        <span className="text-xs font-black text-muted-foreground">{item.level}%</span>
                      </div>
                      <div className="h-3 w-full bg-muted rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${item.color} transition-all duration-1000`} 
                          style={{ width: `${item.level}%` }} 
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="ghost" className="w-full mt-8 rounded-xl font-bold text-primary gap-2">
                  View Skills Map <ChevronRight className="h-4 w-4" />
                </Button>
              </Card>
            </div>

            {/* 5. Badge Collection Shelf */}
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-3xl font-black flex items-center gap-3">
                  <Medal className="h-8 w-8 text-yellow-500" /> Badge Collection
                </h3>
                <Badge variant="outline" className="border-primary/20 text-primary font-bold">12 / 50 Unlocked</Badge>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
                {badges.map((badge) => (
                  <Card key={badge.id} className="group rounded-[2rem] border-none shadow-lg bg-white overflow-hidden text-center p-6 adventure-card-hover cursor-default">
                    <div className={`mx-auto h-16 w-16 rounded-2xl ${badge.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md`}>
                      <badge.icon className="h-8 w-8" />
                    </div>
                    <h4 className="font-black text-sm leading-tight mb-1">{badge.title}</h4>
                    <p className="text-[10px] text-muted-foreground font-medium mb-3">{badge.desc}</p>
                    <div className="text-[8px] font-black uppercase tracking-widest text-primary/50">{badge.date}</div>
                  </Card>
                ))}
              </div>
            </section>

            {/* 6. Recent Victories */}
            <Card className="rounded-[2.5rem] border-none shadow-xl bg-white p-8">
              <h3 className="text-2xl font-black flex items-center gap-2 mb-8">
                <CheckCircle2 className="h-6 w-6 text-green-500" /> Recent Victories
              </h3>
              <div className="space-y-4">
                {[
                  { title: "Quantum Physics for Kids", type: "Module", status: "Completed", xp: "+250 XP", date: "2 hours ago" },
                  { title: "Mars Explorer Challenge", type: "Treasure Hunt", status: "Solved", xp: "+500 XP", date: "Yesterday" },
                  { title: "Weekly Science Quiz", type: "Arena", status: "Ranked #1", xp: "+1,000 XP", date: "2 days ago" },
                ].map((victory, i) => (
                  <div key={i} className="flex items-center justify-between p-4 hover:bg-muted/30 rounded-2xl transition-colors border border-transparent hover:border-muted">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 bg-green-100 rounded-xl flex items-center justify-center">
                        <CheckCircle2 className="h-6 w-6 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-black text-sm">{victory.title}</h4>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase">
                          <span>{victory.type}</span>
                          <span>•</span>
                          <span className="text-primary">{victory.status}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-black text-green-600">{victory.xp}</div>
                      <div className="text-[10px] font-medium text-muted-foreground">{victory.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
