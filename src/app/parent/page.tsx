"use client"

import React from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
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
import { ShieldCheck, TrendingUp, Clock, Target, Calendar, Award } from "lucide-react"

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
  { subject: 'Science', score: 92, color: '#2A8CDC' },
  { subject: 'History', score: 85, color: '#0DE6E6' },
  { subject: 'Math', score: 78, color: '#8b5cf6' },
  { subject: 'Language', score: 95, color: '#f59e0b' },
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
          </header>

          <main className="p-6 md:p-10 max-w-7xl mx-auto space-y-8">
            {/* Student Selector / Overview */}
            <div className="flex flex-col md:flex-row gap-6 items-center bg-white p-6 rounded-3xl shadow-sm border">
              <Avatar className="h-20 w-20 border-4 border-primary">
                <AvatarImage src="https://picsum.photos/seed/student-1/200/200" />
                <AvatarFallback>AE</AvatarFallback>
              </Avatar>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-bold">Alex Explorer's Progress</h2>
                <p className="text-muted-foreground">Showing activity for current school term (Fall 2024)</p>
                <div className="flex flex-wrap gap-2 mt-4 justify-center md:justify-start">
                  <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">Active Today</Badge>
                  <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-none">7 Day Streak</Badge>
                  <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100 border-none">Top 10% Overall</Badge>
                </div>
              </div>
              <div className="flex gap-8">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground font-medium">Weekly Time</p>
                  <p className="text-2xl font-black text-primary">5.2h</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground font-medium">Completed</p>
                  <p className="text-2xl font-black text-accent">14</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Learning Consistency */}
              <Card className="rounded-3xl border-none shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" /> Weekly Consistency
                  </CardTitle>
                  <CardDescription>Daily minutes spent learning</CardDescription>
                </CardHeader>
                <CardContent className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={activityData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} />
                      <YAxis hide />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        cursor={{ fill: 'rgba(42, 140, 220, 0.05)' }}
                      />
                      <Bar dataKey="minutes" fill="#2A8CDC" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Subject Performance */}
              <Card className="rounded-3xl border-none shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-accent" /> Subject Mastery
                  </CardTitle>
                  <CardDescription>Average score per subject area</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {subjectPerformance.map((item) => (
                    <div key={item.subject} className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="font-bold">{item.subject}</span>
                        <span className="font-bold text-muted-foreground">{item.score}%</span>
                      </div>
                      <Progress 
                        value={item.score} 
                        className="h-2.5 bg-muted" 
                        style={{ '--primary': item.color } as React.CSSProperties}
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Recent Milestones */}
            <Card className="rounded-3xl border-none shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-yellow-500" /> Recent Milestones
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { title: "Quantum Master", date: "Yesterday", desc: "Completed the advanced physics module with 100% score.", icon: Trophy, color: "text-purple-500 bg-purple-100" },
                    { title: "Consistency King", date: "2 days ago", desc: "Achieved a 7-day study streak.", icon: Flame, color: "text-orange-500 bg-orange-100" },
                    { title: "Vocabulary Hero", date: "Oct 12", desc: "Learned 50 new words in Smart Translator.", icon: Star, color: "text-accent bg-accent/10" },
                  ].map((m, i) => (
                    <div key={i} className="flex gap-4 items-start p-4 hover:bg-muted/50 rounded-2xl transition-colors">
                      <div className={`p-3 rounded-xl shrink-0 ${m.color}`}>
                        <m.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-bold">{m.title}</h4>
                          <span className="text-xs text-muted-foreground">{m.date}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{m.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
