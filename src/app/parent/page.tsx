"use client"

import React from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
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
  Settings
} from "lucide-react"

const activityData = [
  { day: 'Mon', minutes: 45 },
  { day: 'Tue', minutes: 30 },
  { day: 'Wed', minutes: 60 },
  { day: 'Thu', minutes: 40 },
  { day: 'Fri', minutes: 90 },
  { day: 'Sat', minutes: 20 },
  { day: 'Sun', minutes: 15 },
]

const subjectPerformance = [
  { subject: 'Science', score: 92, color: 'hsl(var(--primary))' },
  { subject: 'Math', score: 78, color: 'hsl(var(--secondary))' },
  { subject: 'English', score: 85, color: 'hsl(var(--accent))' },
  { subject: 'Tech', score: 95, color: '#f59e0b' },
]

export default function ParentDashboard() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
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

          <main className="p-6 md:p-10 max-w-7xl mx-auto space-y-10 w-full">
            {/* 1. Header & Tagline */}
            <section className="space-y-2">
              <h2 className="text-3xl md:text-4xl font-black text-foreground">Explorer Progress Report</h2>
              <p className="text-muted-foreground text-lg font-medium">
                Supporting every step of your child&apos;s learning journey.
              </p>
            </section>

            {/* 2. Student Overview Card */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border-4 border-primary/5 flex flex-col lg:flex-row gap-8 items-center">
              <div className="relative">
                <Avatar className="h-24 w-24 border-4 border-primary shadow-xl">
                  <AvatarImage src="https://picsum.photos/seed/student-1/200/200" />
                  <AvatarFallback>AE</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-2 -right-2 bg-yellow-400 p-1.5 rounded-full border-4 border-white">
                  <Flame className="h-5 w-5 text-white fill-white" />
                </div>
              </div>
              
              <div className="flex-1 text-center lg:text-left space-y-2">
                <div className="flex flex-col lg:flex-row lg:items-center gap-3">
                  <h3 className="text-2xl font-black">Alex Explorer</h3>
                  <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none font-bold">Active Today</Badge>
                    <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none font-bold">Level 12 Hero</Badge>
                  </div>
                </div>
                <p className="text-muted-foreground font-medium flex items-center justify-center lg:justify-start gap-2">
                  <Calendar className="h-4 w-4" /> Current Term: Fall 2024 (Week 8)
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 w-full lg:w-auto">
                {[
                  { label: "Weekly Time", value: "5.2h", icon: Clock, color: "text-primary" },
                  { label: "Lessons Done", value: "14", icon: CheckCircle2, color: "text-green-500" },
                  { label: "Avg. Score", value: "88%", icon: Target, color: "text-accent" },
                  { label: "Streak", value: "7 Days", icon: Flame, color: "text-orange-500" },
                ].map((stat, i) => (
                  <div key={i} className="text-center space-y-1">
                    <div className={`mx-auto h-8 w-8 rounded-lg bg-muted flex items-center justify-center mb-1`}>
                      <stat.icon className={`h-4 w-4 ${stat.color}`} />
                    </div>
                    <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">{stat.label}</p>
                    <p className="text-xl font-black">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* 3. Learning Consistency Chart */}
              <Card className="rounded-[2.5rem] border-none shadow-xl bg-white overflow-hidden">
                <CardHeader className="p-8">
                  <CardTitle className="text-xl font-black flex items-center gap-2">
                    <Clock className="h-6 w-6 text-primary" /> Daily Time Spent
                  </CardTitle>
                  <CardDescription className="font-medium italic">Minutes Alex spent learning this week</CardDescription>
                </CardHeader>
                <CardContent className="h-80 p-8 pt-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={activityData}>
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
                      <Bar dataKey="minutes" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} barSize={40}>
                        {activityData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.minutes > 50 ? 'hsl(var(--accent))' : 'hsl(var(--primary))'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* 4. Subject Mastery Performance */}
              <Card className="rounded-[2.5rem] border-none shadow-xl bg-white p-8">
                <CardHeader className="p-0 mb-8">
                  <CardTitle className="text-xl font-black flex items-center gap-2">
                    <TrendingUp className="h-6 w-6 text-accent" /> Subject Performance
                  </CardTitle>
                  <CardDescription className="font-medium italic">Mastery based on quiz results & lesson depth</CardDescription>
                </CardHeader>
                <CardContent className="p-0 space-y-8">
                  {subjectPerformance.map((item) => (
                    <div key={item.subject} className="space-y-3">
                      <div className="flex justify-between items-center text-sm font-black">
                        <span className="flex items-center gap-2 uppercase tracking-widest text-muted-foreground">{item.subject}</span>
                        <span className="text-primary">{item.score}% Mastery</span>
                      </div>
                      <div className="h-3.5 w-full bg-muted rounded-full overflow-hidden border-2 border-white shadow-inner">
                        <div 
                          className="h-full transition-all duration-1000 ease-out rounded-full" 
                          style={{ width: `${item.score}%`, backgroundColor: item.color }}
                        />
                      </div>
                    </div>
                  ))}
                  <div className="pt-4">
                    <Button variant="ghost" className="w-full rounded-2xl font-bold text-primary gap-2 hover:bg-primary/5">
                      View Detailed Skill Analysis <FileText className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 5. Recent Learning Milestones */}
            <Card className="rounded-[2.5rem] border-none shadow-xl bg-white p-8">
              <CardHeader className="p-0 mb-8">
                <CardTitle className="text-2xl font-black flex items-center gap-2">
                  <Award className="h-7 w-7 text-yellow-500" /> Recent Accomplishments
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-4">
                  {[
                    { title: "Quantum Physics Pioneer", date: "Today", desc: "Completed the advanced physics module with a 100% quiz score.", icon: Trophy, color: "text-purple-600 bg-purple-50" },
                    { title: "Weekly Warrior", date: "2 days ago", desc: "Achieved a perfect 7-day study streak, earning +500 XP.", icon: Flame, color: "text-orange-600 bg-orange-50" },
                    { title: "Polyglot Apprentice", date: "Oct 12", desc: "Successfully translated 25 complex paragraphs in Smart Translator.", icon: Star, color: "text-accent bg-accent/10" },
                  ].map((m, i) => (
                    <div key={i} className="flex gap-6 items-start p-6 hover:bg-muted/30 rounded-3xl transition-all border border-transparent hover:border-muted group">
                      <div className={`p-4 rounded-2xl shrink-0 ${m.color} shadow-sm group-hover:scale-110 transition-transform`}>
                        <m.icon className="h-7 w-7" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <h4 className="font-black text-lg">{m.title}</h4>
                          <Badge variant="outline" className="text-[10px] font-bold text-muted-foreground uppercase">{m.date}</Badge>
                        </div>
                        <p className="text-muted-foreground font-medium mt-1">{m.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Support Message */}
            <section className="text-center pb-10">
              <div className="inline-flex items-center gap-2 p-4 bg-primary/5 rounded-2xl border border-primary/10">
                <p className="text-sm font-medium text-primary italic">
                  &ldquo;Your involvement makes a difference! Keep encouraging Alex to explore new horizons.&rdquo;
                </p>
              </div>
            </section>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}

import { Trophy, Star } from "lucide-react"
