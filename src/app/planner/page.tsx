
"use client"

import React, { useState } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  Calendar as CalendarIcon, 
  Plus, 
  Clock, 
  CheckCircle2, 
  Circle,
  Trash2,
  ChevronRight,
  BookOpen,
  Zap,
  Target
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

type Task = {
  id: string
  time: string
  subject: string
  isCompleted: boolean
}

const initialSchedule: Record<string, Task[]> = {
  "Monday": [
    { id: "1", time: "09:00 AM", subject: "Math - Algebra Basics", isCompleted: true },
    { id: "2", time: "11:00 AM", subject: "Science - Quantum Quiz", isCompleted: false },
  ],
  "Tuesday": [
    { id: "3", time: "10:00 AM", subject: "English - Storytelling", isCompleted: false },
  ],
  "Wednesday": [
    { id: "4", time: "02:00 PM", subject: "Art Studio - Space Poster", isCompleted: false },
  ],
  "Thursday": [],
  "Friday": [],
  "Saturday": [],
  "Sunday": [],
}

export default function PlannerPage() {
  const [schedule, setSchedule] = useState(initialSchedule)
  const [activeDay, setActiveDay] = useState("Monday")
  const [newTask, setNewTask] = useState({ time: "", subject: "" })
  const { toast } = useToast()

  const addTask = () => {
    if (!newTask.time || !newTask.subject) return
    const id = Math.random().toString(36).substr(2, 9)
    setSchedule(prev => ({
      ...prev,
      [activeDay]: [...prev[activeDay], { id, ...newTask, isCompleted: false }]
    }))
    setNewTask({ time: "", subject: "" })
    toast({ title: "Task Added!", description: `New mission scheduled for ${activeDay}.` })
  }

  const toggleTask = (day: string, taskId: string) => {
    setSchedule(prev => ({
      ...prev,
      [day]: prev[day].map(t => t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t)
    }))
  }

  const removeTask = (day: string, taskId: string) => {
    setSchedule(prev => ({
      ...prev,
      [day]: prev[day].filter(t => t.id !== taskId)
    }))
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-[#f8fafc] w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-bold text-primary flex items-center gap-2">
                <CalendarIcon className="h-6 w-6" /> Mission Planner
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 font-black px-4 py-1.5 rounded-full uppercase tracking-widest text-[10px]">
                Season 1 Active
              </Badge>
            </div>
          </header>

          <main className="p-6 md:p-10 max-w-6xl mx-auto space-y-12 w-full">
            {/* 1. Hero / Intro */}
            <section className="text-center space-y-4">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-none px-6 py-2 rounded-full font-black uppercase tracking-widest text-xs">
                Strategy Room
              </Badge>
              <h2 className="text-4xl md:text-6xl font-black text-foreground font-headline tracking-tight leading-tight">
                Plan your <span className="text-primary italic">learning victory!</span> 📅
              </h2>
              <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-medium">
                A legendary explorer always knows their next move. Schedule your missions and stay ahead!
              </p>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* 2. Days Navigator (Left) */}
              <div className="lg:col-span-4 space-y-4">
                <Card className="rounded-[2.5rem] border-none shadow-xl bg-white p-6 overflow-hidden">
                  <h3 className="text-lg font-black flex items-center gap-2 mb-6">
                    <Target className="h-5 w-5 text-primary" /> Adventure Map
                  </h3>
                  <div className="space-y-2">
                    {DAYS.map((day) => (
                      <button
                        key={day}
                        onClick={() => setActiveDay(day)}
                        className={`w-full text-left p-4 rounded-2xl transition-all flex items-center justify-between group ${
                          activeDay === day 
                          ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]' 
                          : 'hover:bg-muted font-bold text-muted-foreground'
                        }`}
                      >
                        <span className="font-black">{day}</span>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className={`border-none text-[10px] font-black ${activeDay === day ? 'bg-white/20 text-white' : 'bg-muted-foreground/10 text-muted-foreground'}`}>
                            {schedule[day].length} Tasks
                          </Badge>
                          <ChevronRight className={`h-4 w-4 transition-transform ${activeDay === day ? 'translate-x-1' : 'group-hover:translate-x-1 opacity-0'}`} />
                        </div>
                      </button>
                    ))}
                  </div>
                </Card>

                {/* Quick Stats Card */}
                <Card className="rounded-[2.5rem] border-none shadow-xl bg-gradient-to-br from-primary to-accent text-white p-8 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
                      <Zap className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-black">Weekly Efficiency</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between text-xs font-black uppercase tracking-widest opacity-80">
                      <span>Completed Tasks</span>
                      <span>4 / 12</span>
                    </div>
                    <div className="h-3 w-full bg-white/20 rounded-full overflow-hidden">
                      <div className="h-full bg-white transition-all duration-1000" style={{ width: '33.3%' }} />
                    </div>
                  </div>
                </Card>
              </div>

              {/* 3. Daily Schedule Editor (Right) */}
              <div className="lg:col-span-8 space-y-6">
                <Card className="rounded-[2.5rem] border-none shadow-2xl bg-white overflow-hidden">
                  <CardHeader className="bg-muted/50 p-8 border-b">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div>
                        <CardTitle className="text-3xl font-black text-foreground">{activeDay}&apos;s Missions</CardTitle>
                        <CardDescription className="text-lg font-medium italic">Execute your plan for maximum discovery!</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Input 
                          placeholder="Time (e.g. 9:00 AM)" 
                          className="h-12 rounded-xl bg-white border-none shadow-sm font-bold"
                          value={newTask.time}
                          onChange={(e) => setNewTask(prev => ({ ...prev, time: e.target.value }))}
                        />
                        <Input 
                          placeholder="What mission?" 
                          className="h-12 rounded-xl bg-white border-none shadow-sm font-bold"
                          value={newTask.subject}
                          onChange={(e) => setNewTask(prev => ({ ...prev, subject: e.target.value }))}
                        />
                        <Button onClick={addTask} className="h-12 w-12 rounded-xl shrink-0 shadow-lg shadow-primary/20">
                          <Plus className="h-6 w-6" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-8 space-y-4 min-h-[400px]">
                    {schedule[activeDay].length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full text-center space-y-6 py-20 opacity-50">
                        <div className="h-24 w-24 bg-muted rounded-full flex items-center justify-center">
                          <BookOpen className="h-12 w-12" />
                        </div>
                        <div>
                          <p className="text-xl font-black">No missions scheduled for {activeDay}.</p>
                          <p className="font-bold">Add a mission above to start your adventure!</p>
                        </div>
                      </div>
                    ) : (
                      schedule[activeDay].map((task) => (
                        <div 
                          key={task.id} 
                          className={`group flex items-center justify-between p-6 rounded-[2rem] border-2 transition-all ${
                            task.isCompleted 
                            ? 'bg-green-50 border-green-100 opacity-70' 
                            : 'bg-white border-muted hover:border-primary shadow-sm hover:shadow-md'
                          }`}
                        >
                          <div className="flex items-center gap-6">
                            <button onClick={() => toggleTask(activeDay, task.id)} className="transition-transform active:scale-90">
                              {task.isCompleted ? (
                                <CheckCircle2 className="h-10 w-10 text-green-500 fill-green-100" />
                              ) : (
                                <Circle className="h-10 w-10 text-muted-foreground/30 hover:text-primary transition-colors" />
                              )}
                            </button>
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 text-xs font-black text-muted-foreground uppercase tracking-widest">
                                <Clock className="h-3 w-3" /> {task.time}
                              </div>
                              <h4 className={`text-xl font-black transition-all ${task.isCompleted ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                                {task.subject}
                              </h4>
                            </div>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => removeTask(activeDay, task.id)}
                            className="opacity-0 group-hover:opacity-100 text-destructive hover:bg-destructive/10 rounded-xl transition-all"
                          >
                            <Trash2 className="h-5 w-5" />
                          </Button>
                        </div>
                      ))
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
