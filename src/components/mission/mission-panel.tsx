
"use client"

import React, { useState, useEffect } from "react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  Rocket, 
  Video, 
  Gamepad2, 
  Lightbulb, 
  Zap, 
  CheckCircle2, 
  Trophy,
  Sparkles,
  ArrowRight,
  Star,
  PartyPopper
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

interface MissionPanelProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const MISSION_DATA = {
  id: "mars-colonization",
  title: "Active Quest: Mars Colonization",
  xpReward: 150,
  badgeReward: "Space Pioneer",
  tasks: [
    { id: "task-1", type: "Video Lesson", title: "Mars – The Red Planet", icon: Video, color: "bg-blue-500", xp: 50 },
    { id: "task-2", type: "Quiz Challenge", title: "Space Knowledge Challenge", icon: Gamepad2, color: "bg-purple-500", xp: 50 },
    { id: "task-3", type: "Learning Game", title: "Planet Match Game", icon: Zap, color: "bg-green-500", xp: 50 },
    { id: "task-4", type: "Curiosity Task", title: "Why do planets orbit the sun?", icon: Lightbulb, color: "bg-orange-500", xp: 50 },
  ]
}

export function MissionPanel({ open, onOpenChange }: MissionPanelProps) {
  const [completedTasks, setCompletedTasks] = useState<string[]>([])
  const [isMissionComplete, setIsMissionComplete] = useState(false)
  const { toast } = useToast()

  const progress = (completedTasks.length / MISSION_DATA.tasks.length) * 100

  const handleCompleteTask = (taskId: string, xp: number) => {
    if (completedTasks.includes(taskId)) return

    setCompletedTasks(prev => [...prev, taskId])
    
    toast({
      title: "🎉 Task Completed!",
      description: `+${xp} XP earned. Great job!`,
      className: "bg-green-500 text-white border-none rounded-2xl shadow-xl",
    })
  }

  useEffect(() => {
    if (completedTasks.length === MISSION_DATA.tasks.length && !isMissionComplete) {
      setIsMissionComplete(true)
    }
  }, [completedTasks, isMissionComplete])

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-xl bg-[#f8fafc] overflow-y-auto border-none">
        {!isMissionComplete ? (
          <div className="space-y-8 py-6">
            <SheetHeader className="text-left">
              <div className="flex items-center gap-3 mb-2">
                <div className="h-12 w-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <Rocket className="h-7 w-7 text-primary animate-float" />
                </div>
                <div>
                  <SheetTitle className="text-2xl font-black text-foreground">{MISSION_DATA.title}</SheetTitle>
                  <SheetDescription className="font-bold text-muted-foreground flex items-center gap-2">
                    Complete all tasks to unlock the <span className="text-primary italic underline underline-offset-4">"{MISSION_DATA.badgeReward}"</span> badge!
                  </SheetDescription>
                </div>
              </div>
            </SheetHeader>

            {/* Mission Progress Tracker */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border-4 border-white space-y-4">
              <div className="flex justify-between items-center font-black">
                <span className="text-sm uppercase tracking-widest text-muted-foreground">Mission Progress</span>
                <span className="text-primary">{Math.round(progress)}%</span>
              </div>
              <div className="relative h-4 w-full bg-muted rounded-full overflow-hidden shadow-inner">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000 ease-out"
                  style={{ width: `${progress}%` }}
                />
                <div className="absolute inset-0 bg-white/10 animate-pulse" />
              </div>
            </div>

            {/* Tasks List */}
            <div className="space-y-4">
              {MISSION_DATA.tasks.map((task) => {
                const isDone = completedTasks.includes(task.id)
                return (
                  <div 
                    key={task.id}
                    className={cn(
                      "group p-5 rounded-[2.5rem] bg-white border-2 transition-all flex items-center justify-between",
                      isDone ? "border-green-100 bg-green-50 opacity-80" : "border-transparent shadow-lg hover:shadow-2xl hover:-translate-y-1"
                    )}
                  >
                    <div className="flex items-center gap-5">
                      <div className={cn(
                        "h-14 w-14 rounded-[1.5rem] flex items-center justify-center text-white shadow-lg",
                        isDone ? "bg-green-500" : task.color
                      )}>
                        {isDone ? <CheckCircle2 className="h-7 w-7" /> : <task.icon className="h-7 w-7" />}
                      </div>
                      <div className="space-y-1">
                        <Badge variant="outline" className={cn(
                          "border-none font-black text-[10px] uppercase px-3 py-1 rounded-full",
                          isDone ? "bg-green-100 text-green-700" : "bg-muted text-muted-foreground"
                        )}>
                          {task.type}
                        </Badge>
                        <h4 className={cn(
                          "text-lg font-black leading-tight",
                          isDone ? "line-through text-muted-foreground" : "text-foreground"
                        )}>
                          {task.title}
                        </h4>
                        <p className="text-xs font-black text-primary flex items-center gap-1">
                          <Zap className="h-3 w-3 fill-primary" /> +{task.xp} XP
                        </p>
                      </div>
                    </div>
                    
                    {isDone ? (
                      <div className="bg-green-100 p-2 rounded-full">
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                      </div>
                    ) : (
                      <Button 
                        size="sm" 
                        className="rounded-xl font-black gap-2 h-10 px-6 shadow-md shadow-primary/20 group-hover:bg-accent"
                        onClick={() => handleCompleteTask(task.id, task.xp)}
                      >
                        Start <ArrowRight className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          /* Celebration Screen */
          <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-10 animate-in zoom-in-95 duration-700">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse scale-150" />
              <div className="relative h-40 w-40 bg-white rounded-full flex items-center justify-center shadow-2xl border-8 border-primary/20 overflow-hidden">
                <PartyPopper className="h-24 w-24 text-primary animate-bounce" />
                <Sparkles className="absolute top-4 right-4 h-8 w-8 text-accent animate-spin-slow" />
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-5xl font-black text-foreground tracking-tighter">Mission Complete!</h2>
              <p className="text-xl font-bold text-muted-foreground">You are officially a Space Pioneer! 🚀</p>
            </div>

            <div className="grid grid-cols-2 gap-6 w-full">
              <div className="bg-white p-6 rounded-3xl shadow-xl border-t-4 border-primary space-y-2">
                <div className="h-10 w-10 bg-primary/10 rounded-xl mx-auto flex items-center justify-center">
                  <Zap className="h-6 w-6 text-primary fill-primary" />
                </div>
                <div className="text-2xl font-black">+{MISSION_DATA.xpReward}</div>
                <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Total XP Gained</div>
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-xl border-t-4 border-accent space-y-2">
                <div className="h-10 w-10 bg-accent/10 rounded-xl mx-auto flex items-center justify-center">
                  <Trophy className="h-6 w-6 text-accent fill-accent" />
                </div>
                <div className="text-sm font-black truncate">{MISSION_DATA.badgeReward}</div>
                <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Badge Unlocked</div>
              </div>
            </div>

            <Button 
              className="w-full h-16 rounded-[2rem] text-xl font-black shadow-2xl shadow-primary/30 gap-3"
              onClick={() => onOpenChange(false)}
            >
              Continue Adventure <Star className="h-6 w-6 fill-white" />
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
