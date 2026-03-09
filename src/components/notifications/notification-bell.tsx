
"use client"

import React, { useState } from "react"
import { 
  Bell, 
  Rocket, 
  Flame, 
  Lightbulb, 
  Gamepad2, 
  Trophy, 
  Check,
  Circle,
  Clock
} from "lucide-react"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import { useRouter } from "next/navigation"

type NotificationType = 'mission' | 'streak' | 'curiosity' | 'quiz' | 'achievement'

interface NotificationItem {
  id: string
  message: string
  type: NotificationType
  timestamp: string
  isRead: boolean
  link: string
}

const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "1",
    message: "Time for today's learning mission!",
    type: "mission",
    timestamp: "5 mins ago",
    isRead: false,
    link: "/"
  },
  {
    id: "2",
    message: "Your learning streak is active. Keep it going!",
    type: "streak",
    timestamp: "2 hours ago",
    isRead: false,
    link: "/planner"
  },
  {
    id: "3",
    message: "New curiosity challenge: Why do volcanoes erupt?",
    type: "curiosity",
    timestamp: "1 day ago",
    isRead: true,
    link: "/refiner"
  },
  {
    id: "4",
    message: "A new quiz is available in Quiz Arena.",
    type: "quiz",
    timestamp: "2 days ago",
    isRead: true,
    link: "/games"
  }
]

const getIcon = (type: NotificationType) => {
  switch (type) {
    case 'mission': return <Rocket className="h-4 w-4 text-blue-500" />
    case 'streak': return <Flame className="h-4 w-4 text-orange-500" />
    case 'curiosity': return <Lightbulb className="h-4 w-4 text-pink-500" />
    case 'quiz': return <Gamepad2 className="h-4 w-4 text-purple-500" />
    case 'achievement': return <Trophy className="h-4 w-4 text-yellow-500" />
    default: return <Bell className="h-4 w-4" />
  }
}

const getColorClass = (type: NotificationType) => {
  switch (type) {
    case 'mission': return "bg-blue-100"
    case 'streak': return "bg-orange-100"
    case 'curiosity': return "bg-pink-100"
    case 'quiz': return "bg-purple-100"
    case 'achievement': return "bg-yellow-100"
    default: return "bg-muted"
  }
}

export function NotificationBell() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(MOCK_NOTIFICATIONS)
  const router = useRouter()
  
  const unreadCount = notifications.filter(n => !n.isRead).length

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n))
  }

  const handleNotificationClick = (n: NotificationItem) => {
    markAsRead(n.id)
    router.push(n.link)
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-2xl bg-white shadow-sm border relative hover:scale-105 transition-transform active:scale-95">
          <Bell className="h-5 w-5 text-muted-foreground" />
          {unreadCount > 0 && (
            <span className="absolute top-2 right-2 h-3 w-3 bg-destructive rounded-full border-2 border-white animate-pulse" />
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0 rounded-[2rem] shadow-2xl border-none bg-white overflow-hidden" align="end">
        <div className="bg-primary p-6 text-white">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-black text-lg">Notifications</h3>
            {unreadCount > 0 && (
              <Badge className="bg-white/20 text-white border-none font-black text-[10px] px-2 py-0.5">
                {unreadCount} NEW
              </Badge>
            )}
          </div>
          <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest">Stay updated with your adventure!</p>
        </div>
        
        <ScrollArea className="h-80">
          <div className="p-2 space-y-1">
            {notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-muted-foreground opacity-50">
                <Bell className="h-10 w-10 mb-2" />
                <p className="font-black text-xs uppercase tracking-widest">No alerts for now</p>
              </div>
            ) : (
              notifications.map((n) => (
                <div 
                  key={n.id}
                  className={cn(
                    "group relative flex gap-4 p-4 rounded-2xl transition-all cursor-pointer hover:bg-muted/50",
                    !n.isRead && "bg-primary/5"
                  )}
                  onClick={() => handleNotificationClick(n)}
                >
                  <div className={cn(
                    "h-10 w-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-110",
                    getColorClass(n.type)
                  )}>
                    {getIcon(n.type)}
                  </div>
                  <div className="flex-1 space-y-1 pr-6">
                    <p className={cn(
                      "text-sm leading-tight",
                      !n.isRead ? "font-black" : "font-medium text-muted-foreground"
                    )}>
                      {n.message}
                    </p>
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground/60 uppercase tracking-tighter">
                      <Clock className="h-3 w-3" /> {n.timestamp}
                    </div>
                  </div>
                  
                  {!n.isRead && (
                    <button 
                      onClick={(e) => {
                        e.stopPropagation()
                        markAsRead(n.id)
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-white border shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-green-50 hover:text-green-600"
                      title="Mark as read"
                    >
                      <Check className="h-3 w-3" />
                    </button>
                  )}
                  
                  {!n.isRead && (
                    <div className="absolute top-4 right-4 h-2 w-2 bg-primary rounded-full group-hover:opacity-0" />
                  )}
                </div>
              ))
            )}
          </div>
        </ScrollArea>
        
        <div className="p-3 border-t bg-muted/20">
          <Button variant="ghost" className="w-full h-10 rounded-xl font-black text-xs text-primary gap-2 hover:bg-primary/5">
            Mark all as read <Check className="h-4 w-4" />
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
