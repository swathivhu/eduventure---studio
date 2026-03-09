"use client"

import React from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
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
import { 
  ShieldCheck, 
  TrendingUp, 
  Clock, 
  Target, 
  Calendar, 
  Award, 
  Flame, 
  CheckCircle2, 
  FileText,
  Download,
  Settings,
  Bell,
  Star,
  Trophy,
  Zap
} from "lucide-react"

const activityData = [
  { day: 'Mon', minutes: 45 },
  { day: 'Tue', minutes: 60 },
  { day: 'Wed', minutes: 30 },
  { day: 'Thu', minutes: 50 },
  { day: 'Fri', minutes: 40 },
  { day: 'Sat', minutes: 20 },
  { day: 'Sun', minutes: 15 },
]

const subjectPerformance = [
  { subject: 'Science', score: 92, color: 'bg-primary' },
  { subject: 'Math', score: 78, color: 'bg-blue-600' },
  { subject: 'English', score: 90, color: 'bg-accent' },
  { subject: 'Tech', score: 95, color: 'bg-purple-500' },
]

const parentAlerts = [
  { id: 1, message: "Alex maintained his 7-day learning streak! 🌟", type: "success" },
  { id: 2, message: "New Achievement Unlocked: 'Science Explorer'", type: "info" },
  { id: 3, message: "Weekly Goal: 2 more Math lessons to reach target.", type: "warning" },
]

export default function ParentDashboard() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-[#f8fafc] w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/70 backdrop-blur-md sticky top-0 z-20">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-bold text-primary flex items-center gap-2">
                <ShieldCheck className="h-6 w-6" /> Parent Insights Portal
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="rounded-xl font-bold gap-2">
                <Download className="h-4 w-4" /> Export Report
              </Button>
              <Button variant="ghost" size="icon" className="rounded-xl">
                <Settings className="h-5 w-5 text-muted-foreground" />
              </Button>
            </div>
          </header>

          <main className="p-6 md:p-10 max-w-7xl mx-auto space-y-10 w-full animate-in fade-in duration-700">
            {/* 1. Page Title & Support Quote */}
            <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1">
                <h2 className="text-3xl font-black text-foreground tracking-tight">Alex&apos;s Learning Journey</h2>
                <p className="text-muted-foreground font-medium italic">Supporting every step of your child&apos;s exploration.</p>
              </div>
              <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4 max-w-xs text-center">
                <p className="text-xs font-bold text-primary italic leading-relaxed">
                  &ldquo;Positive reinforcement increases learning speed by up to 40%. Keep encouraging Alex!&rdquo;
                </p>
              </div>
            </section>

            {/* 2. Student Overview Card */}
            <div className="bg-white p-8 rounded-[3rem] shadow-xl border-4 border-primary/5 flex flex-col lg:flex-row gap-10 items-center overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl -z-10" />
              
              <div className="relative shrink-0">
                <div className="h-32 w-32 rounded-full border-4 border-white shadow-2xl overflow-hidden bg-muted">
                  <Avatar className="h-full w-full">
                    <AvatarImage src="https://picsum.photos/seed/student-1/200/200" />
                    <AvatarFallback>AE</AvatarFallback>
                  </Avatar>
                </div>
                <div className="absolute -bottom-2 -right-2 bg-yellow-400 p-2 rounded-2xl border-4 border-white shadow-lg">
                  <Flame className="h-6 w-6 text-white fill-white" />
                </div>
              </div>
              
              <div className="flex-1 text-center lg:text-left space-y-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                    <h3 className="text-3xl font-black">Alex Explorer</h3>
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none font-bold px-3 py-1">Active Now</Badge>
                  </div>
                  <p className="text-muted-foreground font-bold flex items-center justify-center lg:justify-start gap-2">
                    <Calendar className="h-4 w-4" /> Level 12 Student • Age 14
                  </p>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-2xl">
                  {[
                    { label: "Total XP", value: "2,450", icon: Zap, color: "text-primary", bg: "bg-primary/10" },
                    { label: "Streak", value: "7 Days", icon: Flame, color: "text-orange-500", bg: "bg-orange-50" },
                    { label: "Missions", value: "18", icon: Target, color: "text-accent", bg: "bg-accent/10" },
                    { label: "Badges", value: "12", icon: Trophy, color: "text-yellow-600", bg: "bg-yellow-50" },
                  ].map((stat, i) => (
                    <div key={i} className="bg-muted/30 p-4 rounded-2xl border border-muted/50 text-center space-y-1">
                      <div className={`mx-auto h-8 w-8 rounded-lg ${stat.bg} flex items-center justify-center mb-1`}>
                        <stat.icon className={`h-4 w-4 ${stat.color}`} />
                      </div>
                      <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">{stat.label}</p>
                      <p className="text-xl font-black">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* 3. Learning Consistency Chart (Left) */}
              <div className="lg:col-span-8 space-y-10">
                <Card className="rounded-[3rem] border-none shadow-xl bg-white overflow-hidden">
                  <CardHeader className="p-10 pb-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-2xl font-black flex items-center gap-3">
                          <Clock className="h-7 w-7 text-primary" /> Weekly Study Activity
                        </CardTitle>
                        <CardDescription className="text-lg font-medium italic mt-1">Consistency report for the last 7 days</CardDescription>
                      </div>
                      <Badge variant="outline" className="h-10 px-4 rounded-xl font-bold bg-muted/50">Last 7 Days</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="h-96 p-10 pt-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={activityData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                        <XAxis 
                          dataKey="day" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fill: '#64748b', fontSize: 13, fontWeight: 700 }}
                        />
                        <YAxis hide />
                        <Tooltip 
                          contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', padding: '20px' }}
                          cursor={{ fill: 'rgba(42, 140, 220, 0.05)' }}
                        />
                        <Bar dataKey="minutes" fill="hsl(var(--primary))" radius={[12, 12, 0, 0]} barSize={48}>
                          {activityData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.minutes > 50 ? 'hsl(var(--accent))' : 'hsl(var(--primary))'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* 4. Recent Learning Milestones */}
                <Card className="rounded-[3rem] border-none shadow-xl bg-white p-10">
                  <div className="flex items-center justify-between mb-10">
                    <h3 className="text-2xl font-black flex items-center gap-3">
                      <CheckCircle2 className="h-7 w-7 text-green-500" /> Recent Accomplishments
                    </h3>
                    <Button variant="ghost" className="text-primary font-black gap-2 hover:bg-primary/5 rounded-xl">
                      Full History <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="space-y-6">
                    {[
                      { title: "Quantum Physics Pioneer", date: "Today", desc: "Completed the advanced physics module with a 100% quiz score.", icon: Star, color: "text-purple-600 bg-purple-50" },
                      { title: "Weekly Warrior", date: "2 days ago", desc: "Achieved a perfect 7-day study streak, earning +500 XP.", icon: Flame, color: "text-orange-600 bg-orange-50" },
                      { title: "Math Legend", date: "Oct 12", desc: "Successfully completed 15 algebra puzzles in the Quiz Arena.", icon: Trophy, color: "text-yellow-600 bg-yellow-50" },
                    ].map((m, i) => (
                      <div key={i} className="flex gap-6 items-start p-6 hover:bg-muted/40 rounded-[2rem] transition-all border border-transparent hover:border-muted group">
                        <div className={`p-5 rounded-2xl shrink-0 ${m.color} shadow-sm group-hover:scale-110 transition-transform`}>
                          <m.icon className="h-8 w-8" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex justify-between items-start">
                            <h4 className="font-black text-xl text-foreground">{m.title}</h4>
                            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{m.date}</span>
                          </div>
                          <p className="text-muted-foreground text-base font-medium leading-relaxed">{m.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* 5. Subject Mastery & Alerts (Right) */}
              <div className="lg:col-span-4 space-y-10">
                {/* Parent Alerts */}
                <Card className="rounded-[2.5rem] border-none shadow-xl bg-white overflow-hidden">
                  <CardHeader className="p-8 bg-primary text-white">
                    <CardTitle className="text-lg font-black flex items-center gap-2 uppercase tracking-widest">
                      <Bell className="h-5 w-5" /> Explorer Alerts
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-3">
                    {parentAlerts.map((alert) => (
                      <div key={alert.id} className="p-4 rounded-2xl bg-muted/50 border border-muted flex gap-3 items-start transition-all hover:bg-muted">
                        <div className={`mt-1 h-2 w-2 rounded-full shrink-0 ${alert.type === 'success' ? 'bg-green-500' : alert.type === 'warning' ? 'bg-orange-500' : 'bg-primary'}`} />
                        <p className="text-sm font-bold text-foreground leading-snug">{alert.message}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Subject Mastery Performance */}
                <Card className="rounded-[2.5rem] border-none shadow-xl bg-white p-8">
                  <div className="space-y-1 mb-8">
                    <h3 className="text-xl font-black flex items-center gap-3">
                      <TrendingUp className="h-6 w-6 text-accent" /> Subject Performance
                    </h3>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Mastery Progress</p>
                  </div>
                  <div className="space-y-8">
                    {subjectPerformance.map((item) => (
                      <div key={item.subject} className="space-y-3">
                        <div className="flex justify-between items-center text-sm font-black">
                          <span className="flex items-center gap-2 uppercase tracking-widest text-muted-foreground">{item.subject}</span>
                          <span className="text-primary">{item.score}%</span>
                        </div>
                        <div className="h-4 w-full bg-muted rounded-full overflow-hidden border-2 border-white shadow-inner">
                          <div 
                            className={`h-full transition-all duration-1000 ease-out rounded-full ${item.color}`}
                            style={{ width: `${item.score}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="pt-8">
                    <Button variant="outline" className="w-full h-12 rounded-2xl font-black text-primary gap-2 hover:bg-primary/5 border-primary/20">
                      Skill Analysis <FileText className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>

                {/* Achievement Gallery Preview */}
                <Card className="rounded-[2.5rem] border-none shadow-xl bg-gradient-to-br from-indigo-600 to-indigo-800 text-white p-8 space-y-6">
                  <h3 className="text-lg font-black flex items-center gap-2 uppercase tracking-widest">
                    <Trophy className="h-5 w-5 text-yellow-400" /> Recent Badges
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { icon: Trophy, name: "Quiz Champion", color: "bg-white/20" },
                      { icon: Award, name: "Science Explorer", color: "bg-white/20" },
                    ].map((badge, i) => (
                      <div key={i} className="flex flex-col items-center gap-2 text-center p-3 rounded-2xl bg-white/10 border border-white/10">
                        <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${badge.color}`}>
                          <badge.icon className="h-7 w-7 text-yellow-400" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-tighter">{badge.name}</span>
                      </div>
                    ))}
                  </div>
                  <Button variant="ghost" className="w-full h-10 rounded-xl font-black text-xs text-white/80 hover:bg-white/10 border border-white/10">
                    View Full Trophy Case
                  </Button>
                </Card>
              </div>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}

import { ChevronRight } from "lucide-react"
