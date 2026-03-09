
"use client"

import React, { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  Maximize2, 
  CheckCircle2, 
  ArrowLeft, 
  ChevronRight,
  Zap,
  Star,
  Clock,
  MessageSquare
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import Image from "next/image"

const videoModules = [
  { 
    id: "math-1", 
    title: "The Mystery of Prime Numbers", 
    subject: "Math", 
    duration: "15m", 
    progress: 80, 
    rating: 4.9, 
    description: "Dive deep into the fascinating world of prime numbers. Discover why they are the building blocks of mathematics and how they are used in modern cryptography.",
    img: "https://picsum.photos/seed/math-1/600/400" 
  },
  { 
    id: "science-1", 
    title: "Quantum Physics for Kids", 
    subject: "Science", 
    duration: "22m", 
    progress: 30, 
    rating: 5.0, 
    description: "Ever wondered how particles can be in two places at once? Join us as we explore the weird and wonderful world of quantum mechanics, simplified for young explorers.",
    img: "https://picsum.photos/seed/science-1/600/400" 
  },
  { 
    id: "space-1", 
    title: "Journey to the Black Hole", 
    subject: "Space & Nature", 
    duration: "30m", 
    progress: 95, 
    rating: 5.0, 
    description: "Buckle up for a trip beyond the event horizon. Learn what happens to light and time as we approach one of the universe's most mysterious objects.",
    img: "https://picsum.photos/seed/space-1/600/400" 
  },
]

export default function VideoPlayerPage() {
  const { videoId } = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [isPlaying, setIsPlaying] = useState(false)
  const [videoProgress, setVideoProgress] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)

  const video = videoModules.find(v => v.id === videoId) || videoModules[0]

  useEffect(() => {
    let interval: any
    if (isPlaying && videoProgress < 100) {
      interval = setInterval(() => {
        setVideoProgress(prev => Math.min(prev + 1, 100))
      }, 500)
    }
    return () => clearInterval(interval)
  }, [isPlaying, videoProgress])

  const handleComplete = () => {
    setIsCompleted(true)
    setVideoProgress(100)
    toast({
      title: "🎉 Lesson Completed!",
      description: "+20 XP earned. You're leveling up!",
      className: "bg-green-500 text-white border-none rounded-[2rem] shadow-2xl",
    })
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-full">
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <h1 className="text-xl font-bold text-primary truncate max-w-[200px] md:max-w-md">
                {video.title}
              </h1>
            </div>
          </header>

          <main className="p-4 md:p-8 max-w-6xl mx-auto space-y-8 w-full animate-in fade-in duration-500">
            {/* 1. Video Player Area */}
            <div className="space-y-6">
              <Card className="rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl relative aspect-video bg-black group">
                <Image 
                  src={video.img} 
                  fill 
                  alt={video.title} 
                  className={`object-cover transition-opacity duration-700 ${isPlaying ? 'opacity-40' : 'opacity-70'}`}
                />
                
                {/* Simulated Play Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {!isPlaying && (
                    <Button 
                      size="icon" 
                      onClick={() => setIsPlaying(true)}
                      className="h-24 w-24 rounded-full bg-primary/90 text-white hover:scale-110 hover:bg-primary transition-all shadow-2xl"
                    >
                      <Play className="h-10 w-10 fill-white translate-x-1" />
                    </Button>
                  )}
                  {isPlaying && videoProgress === 100 && (
                    <div className="bg-white/90 backdrop-blur-md p-8 rounded-[2.5rem] text-center space-y-4 animate-in zoom-in-95">
                      <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto" />
                      <h3 className="text-2xl font-black">Mission Accomplished!</h3>
                      <Button onClick={handleComplete} disabled={isCompleted} className="rounded-xl font-black bg-green-500 hover:bg-green-600">
                        {isCompleted ? 'Rewards Collected' : 'Collect +20 XP'}
                      </Button>
                    </div>
                  )}
                </div>

                {/* Video Controls Bar */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent flex flex-col gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="space-y-1">
                    <Progress value={videoProgress} className="h-2 bg-white/20" />
                    <div className="flex justify-between text-[10px] font-bold text-white uppercase tracking-widest">
                      <span>{Math.floor(videoProgress * 0.15)}:00</span>
                      <span>{video.duration}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-6">
                      <button onClick={() => setIsPlaying(!isPlaying)} className="hover:scale-110 transition-transform">
                        {isPlaying ? <Pause className="h-6 w-6 fill-white" /> : <Play className="h-6 w-6 fill-white" />}
                      </button>
                      <button className="hover:scale-110 transition-transform"><RotateCcw className="h-6 w-6" /></button>
                      <div className="flex items-center gap-2">
                        <Volume2 className="h-6 w-6" />
                        <div className="w-20 h-1.5 bg-white/20 rounded-full"><div className="w-3/4 h-full bg-white rounded-full" /></div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <button className="hover:scale-110 transition-transform"><Maximize2 className="h-6 w-6" /></button>
                    </div>
                  </div>
                </div>
              </Card>

              {/* 2. Video Info & Actions */}
              <div className="flex flex-col lg:flex-row gap-8 justify-between items-start">
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-primary/10 text-primary border-none px-4 py-1 rounded-full font-black uppercase text-xs">
                      {video.subject}
                    </Badge>
                    <div className="flex items-center gap-1 text-yellow-500 font-bold text-sm">
                      <Star className="h-4 w-4 fill-yellow-500" /> {video.rating}
                    </div>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-black text-foreground">{video.title}</h2>
                  <p className="text-muted-foreground text-lg font-medium leading-relaxed max-w-3xl">
                    {video.description}
                  </p>
                </div>

                <div className="w-full lg:w-auto space-y-4">
                  <Card className="p-6 rounded-[2rem] border-none shadow-xl bg-white space-y-6 min-w-[300px]">
                    <div className="flex items-center justify-between font-black">
                      <span className="text-sm uppercase tracking-widest text-muted-foreground">Completion</span>
                      <span className="text-primary">{videoProgress}%</span>
                    </div>
                    <Progress value={videoProgress} className="h-3 bg-muted" />
                    <div className="pt-2">
                      <Button 
                        onClick={handleComplete} 
                        disabled={isCompleted}
                        className={`w-full h-14 rounded-2xl font-black text-lg gap-3 shadow-xl transition-all active:scale-95 ${
                          isCompleted ? 'bg-green-100 text-green-700 hover:bg-green-100' : 'bg-primary hover:bg-primary/90'
                        }`}
                      >
                        {isCompleted ? <CheckCircle2 className="h-6 w-6" /> : <Zap className="h-6 w-6" />}
                        {isCompleted ? 'LESSON COMPLETED' : 'MARK COMPLETED'}
                      </Button>
                    </div>
                  </Card>
                </div>
              </div>
            </div>

            {/* 3. Next Lessons & Discussion */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-6">
                <h3 className="text-2xl font-black flex items-center gap-2">
                  <MessageSquare className="h-6 w-6 text-primary" /> Explorer Discussion
                </h3>
                <Card className="rounded-[2.5rem] border-none shadow-lg bg-white p-8">
                  <div className="flex gap-4">
                    <div className="h-10 w-10 rounded-full bg-muted shrink-0" />
                    <div className="flex-1 space-y-4">
                      <div className="h-12 bg-muted/30 rounded-2xl border-2 border-dashed border-muted flex items-center px-4 text-muted-foreground font-bold italic">
                        Ask a question about this lesson...
                      </div>
                      <div className="space-y-6 pt-4">
                        {[1, 2].map(i => (
                          <div key={i} className="flex gap-4">
                            <div className="h-10 w-10 rounded-full bg-primary/10 shrink-0 overflow-hidden">
                              <Image src={`https://picsum.photos/seed/user-${i+10}/50/50`} width={40} height={40} alt="User" />
                            </div>
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="font-black text-sm">Explorer #{i + 100}</span>
                                <span className="text-[10px] font-bold text-muted-foreground uppercase">2 hours ago</span>
                              </div>
                              <p className="text-sm font-medium text-foreground/80">This video made the concept so much easier to understand! Can we have more examples on the event horizon?</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-black flex items-center gap-2">
                  <ChevronRight className="h-6 w-6 text-accent" /> Up Next
                </h3>
                {videoModules.filter(v => v.id !== videoId).map(next => (
                  <Card key={next.id} onClick={() => router.push(`/learning/${next.id}`)} className="group rounded-[2rem] border-none shadow-md bg-white p-4 cursor-pointer adventure-card-hover">
                    <div className="flex gap-4">
                      <div className="relative h-20 w-32 shrink-0 rounded-2xl overflow-hidden">
                        <Image src={next.img} fill alt={next.title} className="object-cover" />
                        <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Play className="h-6 w-6 fill-white text-white" />
                        </div>
                      </div>
                      <div className="flex-1 flex flex-col justify-center gap-1">
                        <h4 className="font-black text-sm line-clamp-2 leading-tight group-hover:text-primary transition-colors">{next.title}</h4>
                        <div className="flex items-center gap-3 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {next.duration}</span>
                          <span className="text-accent">{next.subject}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
