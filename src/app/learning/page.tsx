"use client"

import React, { useState } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { 
  Search, 
  Play, 
  Clock, 
  BookOpen, 
  Star, 
  Filter, 
  Calculator, 
  Beaker, 
  Book, 
  Cpu, 
  Telescope,
  Sparkles,
  CheckCircle2,
  ChevronRight
} from "lucide-react"
import Image from "next/image"

const subjects = [
  { name: "Math", icon: Calculator, color: "bg-blue-500" },
  { name: "Science", icon: Beaker, color: "bg-green-500" },
  { name: "English", icon: Book, color: "bg-orange-500" },
  { name: "Technology", icon: Cpu, color: "bg-purple-500" },
  { name: "Space & Nature", icon: Telescope, color: "bg-teal-500" },
]

const videoModules = [
  { 
    id: 1, 
    title: "The Mystery of Prime Numbers", 
    subject: "Math", 
    duration: "15m", 
    progress: 80, 
    rating: 4.9, 
    img: "https://picsum.photos/seed/math-1/600/400" 
  },
  { 
    id: 2, 
    title: "Quantum Physics for Kids", 
    subject: "Science", 
    duration: "22m", 
    progress: 30, 
    rating: 5.0, 
    img: "https://picsum.photos/seed/science-1/600/400" 
  },
  { 
    id: 3, 
    title: "Mastering Storytelling", 
    subject: "English", 
    duration: "18m", 
    progress: 0, 
    rating: 4.7, 
    img: "https://picsum.photos/seed/english-1/600/400" 
  },
  { 
    id: 4, 
    title: "Robotics and the Future", 
    subject: "Technology", 
    duration: "25m", 
    progress: 10, 
    rating: 4.8, 
    img: "https://picsum.photos/seed/tech-1/600/400" 
  },
  { 
    id: 5, 
    title: "Journey to the Black Hole", 
    subject: "Space & Nature", 
    duration: "30m", 
    progress: 95, 
    rating: 5.0, 
    img: "https://picsum.photos/seed/space-1/600/400" 
  },
  { 
    id: 6, 
    title: "Photosynthesis Explained", 
    subject: "Science", 
    duration: "12m", 
    progress: 50, 
    rating: 4.6, 
    img: "https://picsum.photos/seed/nature-1/600/400" 
  },
]

export default function LearningHub() {
  const [activeFilter, setActiveFilter] = useState("All")

  const filteredVideos = activeFilter === "All" 
    ? videoModules 
    : videoModules.filter(v => v.subject === activeFilter)

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-bold text-primary flex items-center gap-2">
                <Play className="h-6 w-6 fill-primary" /> Video Learning Hub
              </h1>
            </div>
          </header>

          <main className="p-6 md:p-10 space-y-12 max-w-7xl mx-auto w-full">
            {/* 1. Header & Tagline */}
            <section className="text-center space-y-4">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-none px-4 py-1.5 rounded-full font-bold">
                Watch, Learn, and Discover!
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black text-foreground font-headline">Your Visual Journey Starts Here</h2>
              <div className="relative max-w-2xl mx-auto mt-8">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                  placeholder="What mission will you start today?" 
                  className="pl-12 h-14 rounded-2xl bg-white border-none shadow-xl text-lg"
                />
              </div>
            </section>

            {/* 2. Subject Filters */}
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-black flex items-center gap-2">
                  <BookOpen className="h-6 w-6 text-primary" /> Explore Subjects
                </h3>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                <Button 
                  onClick={() => setActiveFilter("All")}
                  variant={activeFilter === "All" ? "default" : "outline"}
                  className="rounded-2xl h-12 px-6 font-bold"
                >
                  All Topics
                </Button>
                {subjects.map((sub) => (
                  <Button 
                    key={sub.name}
                    onClick={() => setActiveFilter(sub.name)}
                    variant={activeFilter === sub.name ? "default" : "outline"}
                    className={`rounded-2xl h-12 px-6 font-bold gap-2 transition-all ${activeFilter === sub.name ? '' : 'hover:border-primary'}`}
                  >
                    <sub.icon className="h-4 w-4" />
                    {sub.name}
                  </Button>
                ))}
              </div>
            </section>

            {/* 3. Featured Player / Hero Area */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card className="group overflow-hidden rounded-[2.5rem] border-none shadow-2xl relative aspect-video bg-black">
                  <Image 
                    src="https://picsum.photos/seed/featured-vid/1200/800" 
                    fill 
                    alt="Featured Lesson" 
                    className="object-cover opacity-60 transition-transform duration-1000 group-hover:scale-105"
                    data-ai-hint="space adventure"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Button className="h-20 w-20 rounded-full bg-white/20 backdrop-blur-xl border-4 border-white/50 hover:scale-110 transition-transform group/btn shadow-2xl">
                      <Play className="h-8 w-8 fill-white text-white" />
                    </Button>
                  </div>
                  <div className="absolute bottom-0 left-0 p-10 text-white space-y-4">
                    <Badge className="bg-accent text-white border-none font-bold">New Mission</Badge>
                    <h2 className="text-4xl font-black leading-tight max-w-xl">Deep Space Exploration: Life Beyond Earth?</h2>
                    <div className="flex items-center gap-6 opacity-80 font-bold">
                      <span className="flex items-center gap-2"><Clock className="h-4 w-4" /> 45 minutes</span>
                      <span className="flex items-center gap-2"><Beaker className="h-4 w-4" /> Science & Space</span>
                    </div>
                  </div>
                </Card>
              </div>

              {/* 4. AI Recommended Sidebar */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-black flex items-center gap-2">
                    <Sparkles className="h-6 w-6 text-accent" /> AI Suggestions
                  </h3>
                </div>
                <div className="space-y-4">
                  {videoModules.slice(0, 3).map((video) => (
                    <Card key={video.id} className="rounded-3xl border-none shadow-md adventure-card-hover overflow-hidden cursor-pointer bg-white">
                      <div className="flex p-3 gap-4">
                        <div className="relative h-24 w-32 shrink-0 rounded-2xl overflow-hidden">
                          <Image src={video.img} fill alt={video.title} className="object-cover" />
                          <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                            <Play className="h-6 w-6 fill-white text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        </div>
                        <div className="flex-1 flex flex-col justify-center space-y-2">
                          <h4 className="font-bold text-sm leading-tight line-clamp-2">{video.title}</h4>
                          <div className="flex items-center justify-between text-[10px] font-black uppercase text-muted-foreground tracking-widest">
                            <span className="text-primary">{video.subject}</span>
                            <span>{video.duration}</span>
                          </div>
                          <Progress value={video.progress} className="h-1.5" />
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
                <Button variant="ghost" className="w-full rounded-2xl text-primary font-bold gap-2 hover:bg-primary/5">
                  See More AI Picks <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </section>

            {/* 5. Subject Video Grid */}
            <section className="space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="text-3xl font-black">Ready to Discover</h3>
                <div className="flex items-center gap-2 text-muted-foreground font-bold">
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <span>Showing {filteredVideos.length} Modules</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredVideos.map((video) => (
                  <Card key={video.id} className="group rounded-[2rem] overflow-hidden border-none shadow-lg adventure-card-hover bg-white">
                    <div className="relative h-56">
                      <Image src={video.img} fill alt={video.title} className="object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-white/90 backdrop-blur text-primary border-none font-black px-3 py-1 shadow-sm uppercase tracking-tighter">
                          {video.subject}
                        </Badge>
                      </div>
                      <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="bg-white p-5 rounded-full shadow-2xl transform scale-0 group-hover:scale-100 transition-transform duration-300">
                          <Play className="h-8 w-8 fill-primary text-primary" />
                        </div>
                      </div>
                      {video.progress > 0 && (
                        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-black/20">
                          <div className="h-full bg-accent" style={{ width: `${video.progress}%` }} />
                        </div>
                      )}
                    </div>
                    <CardContent className="p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-muted-foreground flex items-center gap-1 uppercase tracking-widest">
                          <Clock className="h-3 w-3" /> {video.duration}
                        </span>
                        <div className="flex items-center gap-1 text-xs font-black text-yellow-600 bg-yellow-50 px-2 py-1 rounded-lg">
                          <Star className="h-3 w-3 fill-yellow-600" /> {video.rating}
                        </div>
                      </div>
                      <h4 className="text-xl font-black group-hover:text-primary transition-colors leading-tight">{video.title}</h4>
                      
                      <div className="flex items-center justify-between pt-2">
                        <div className="flex -space-x-2">
                          {[1, 2, 3].map(i => (
                            <div key={i} className="h-7 w-7 rounded-full border-2 border-white bg-muted overflow-hidden">
                              <Image src={`https://picsum.photos/seed/user-${i}/50/50`} width={30} height={30} alt="User" />
                            </div>
                          ))}
                          <div className="h-7 w-7 rounded-full border-2 border-white bg-primary/10 flex items-center justify-center text-[8px] font-bold text-primary">
                            +12
                          </div>
                        </div>
                        {video.progress === 100 ? (
                          <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none gap-1 font-bold">
                            <CheckCircle2 className="h-3 w-3" /> Completed
                          </Badge>
                        ) : (
                          <Button variant="outline" size="sm" className="rounded-xl font-bold text-xs h-8">
                            {video.progress > 0 ? 'Continue' : 'Start Now'}
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
