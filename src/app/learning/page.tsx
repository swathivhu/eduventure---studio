
"use client"

import React, { useState } from "react"
import Link from "next/link"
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
  { name: "Science", icon: Beaker, color: "bg-green-500" },
  { name: "Math", icon: Calculator, color: "bg-blue-500" },
  { name: "Technology", icon: Cpu, color: "bg-purple-500" },
  { name: "Nature & Space", icon: Telescope, color: "bg-teal-500" },
  { name: "English", icon: Book, color: "bg-orange-500" },
]

const videoModules = [
  // Science Section
  { 
    id: "sci-1", 
    title: "The Solar System Explained", 
    subject: "Science", 
    duration: "6m", 
    progress: 0, 
    rating: 4.9, 
    description: "Learn about planets, orbits, and space in a simple way.",
    img: "https://picsum.photos/seed/solar-system/600/400" 
  },
  { 
    id: "sci-2", 
    title: "How Volcanoes Erupt", 
    subject: "Science", 
    duration: "5m", 
    progress: 0, 
    rating: 4.8, 
    description: "Discover the science behind volcanic eruptions.",
    img: "https://picsum.photos/seed/volcano-edu/600/400" 
  },
  { 
    id: "sci-3", 
    title: "The Water Cycle", 
    subject: "Science", 
    duration: "4m", 
    progress: 0, 
    rating: 4.7, 
    description: "Understand evaporation, condensation, and precipitation.",
    img: "https://picsum.photos/seed/water-cycle/600/400" 
  },
  // Math Section
  { 
    id: "math-1", 
    title: "Understanding Fractions", 
    subject: "Math", 
    duration: "5m", 
    progress: 0, 
    rating: 4.6, 
    description: "A simple explanation of fractions using visuals.",
    img: "https://picsum.photos/seed/math-fractions/600/400" 
  },
  { 
    id: "math-2", 
    title: "Introduction to Algebra", 
    subject: "Math", 
    duration: "6m", 
    progress: 0, 
    rating: 4.9, 
    description: "Learn the basics of algebra and solving equations.",
    img: "https://picsum.photos/seed/algebra-basics/600/400" 
  },
  // Tech Section
  { 
    id: "tech-1", 
    title: "What is Artificial Intelligence?", 
    subject: "Technology", 
    duration: "5m", 
    progress: 0, 
    rating: 5.0, 
    description: "A beginner-friendly introduction to AI.",
    img: "https://picsum.photos/seed/ai-tech/600/400" 
  },
  { 
    id: "tech-2", 
    title: "How the Internet Works", 
    subject: "Technology", 
    duration: "6m", 
    progress: 0, 
    rating: 4.8, 
    description: "Understand how websites and networks function.",
    img: "https://picsum.photos/seed/internet-edu/600/400" 
  },
  // Nature & Space Section
  { 
    id: "space-1", 
    title: "Life on Earth", 
    subject: "Nature & Space", 
    duration: "5m", 
    progress: 0, 
    rating: 4.7, 
    description: "Explore different ecosystems on our planet.",
    img: "https://picsum.photos/seed/earth-life/600/400" 
  },
  { 
    id: "space-2", 
    title: "The Mystery of Black Holes", 
    subject: "Nature & Space", 
    duration: "6m", 
    progress: 0, 
    rating: 5.0, 
    description: "Learn what black holes are and how they work.",
    img: "https://picsum.photos/seed/black-hole-edu/600/400" 
  },
]

export default function LearningHub() {
  const [activeFilter, setActiveFilter] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredVideos = videoModules.filter(v => {
    const matchesFilter = activeFilter === "All" || v.subject === activeFilter;
    const matchesSearch = v.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  })

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-bold text-primary flex items-center gap-2">
                <Play className="h-6 w-6 fill-primary animate-pulse" /> Video Learning Hub
              </h1>
            </div>
          </header>

          <main className="p-6 md:p-10 space-y-12 max-w-7xl mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* 1. Header & Tagline */}
            <section className="text-center space-y-6">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-none px-6 py-2 rounded-full font-black uppercase tracking-widest text-xs">
                Watch, Learn, and Discover!
              </Badge>
              <h2 className="text-4xl md:text-7xl font-black text-foreground font-headline tracking-tighter">Your Visual Journey Starts Here</h2>
              <div className="relative max-w-3xl mx-auto mt-8">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
                <Input 
                  placeholder="What mission will you start today?" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-16 h-16 rounded-[2rem] bg-white border-none shadow-2xl text-xl font-medium focus-visible:ring-primary"
                />
              </div>
            </section>

            {/* 2. Subject Filters */}
            <section className="space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="text-3xl font-black flex items-center gap-4">
                  <BookOpen className="h-8 w-8 text-primary" /> Explore Subjects
                </h3>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-hide px-2">
                <Button 
                  onClick={() => setActiveFilter("All")}
                  variant={activeFilter === "All" ? "default" : "outline"}
                  className={`rounded-2xl h-14 px-8 font-black text-lg transition-all ${activeFilter === "All" ? 'shadow-xl shadow-primary/20 scale-105' : 'bg-white'}`}
                >
                  All Topics
                </Button>
                {subjects.map((sub) => (
                  <Button 
                    key={sub.name}
                    onClick={() => setActiveFilter(sub.name)}
                    variant={activeFilter === sub.name ? "default" : "outline"}
                    className={`rounded-2xl h-14 px-8 font-black text-lg gap-3 transition-all bg-white ${activeFilter === sub.name ? 'shadow-xl shadow-primary/20 scale-105' : 'hover:border-primary hover:text-primary'}`}
                  >
                    <sub.icon className={`h-5 w-5 ${activeFilter === sub.name ? 'text-white' : ''}`} />
                    {sub.name}
                  </Button>
                ))}
              </div>
            </section>

            {/* 3. Featured Player / Hero Area */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2">
                <Link href="/learning/sci-1">
                  <Card className="group overflow-hidden rounded-[3rem] border-none shadow-2xl relative aspect-video bg-black cursor-pointer adventure-card-hover">
                    <Image 
                      src="https://picsum.photos/seed/featured-vid/1200/800" 
                      fill 
                      alt="Featured Lesson" 
                      className="object-cover opacity-70 transition-transform duration-1000 group-hover:scale-105"
                      data-ai-hint="space adventure"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="h-24 w-24 rounded-full bg-white/20 backdrop-blur-xl border-4 border-white/50 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/30 transition-all shadow-2xl">
                        <Play className="h-10 w-10 fill-white text-white translate-x-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 p-12 text-white space-y-6">
                      <Badge className="bg-accent text-white border-none font-black px-6 py-2 rounded-full uppercase tracking-widest text-xs">New Mission</Badge>
                      <h2 className="text-4xl md:text-5xl font-black leading-tight max-w-2xl tracking-tighter">Deep Space Exploration: Life Beyond Earth?</h2>
                      <div className="flex items-center gap-8 opacity-90 font-black uppercase tracking-widest text-sm">
                        <span className="flex items-center gap-3"><Clock className="h-5 w-5 text-accent" /> 45 minutes</span>
                        <span className="flex items-center gap-3"><Beaker className="h-5 w-5 text-accent" /> Science & Space</span>
                      </div>
                    </div>
                  </Card>
                </Link>
              </div>

              {/* 4. AI Recommended Sidebar */}
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-3xl font-black flex items-center gap-4">
                    <Sparkles className="h-8 w-8 text-accent animate-spin-slow" /> AI Picks
                  </h3>
                </div>
                <div className="space-y-6">
                  {videoModules.slice(0, 3).map((video) => (
                    <Link key={video.id} href={`/learning/${video.id}`}>
                      <Card className="rounded-[2.5rem] border-none shadow-lg adventure-card-hover overflow-hidden cursor-pointer bg-white group mb-4">
                        <div className="flex p-4 gap-6">
                          <div className="relative h-28 w-40 shrink-0 rounded-3xl overflow-hidden">
                            <Image src={video.img} fill alt={video.title} className="object-cover group-hover:scale-110 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <Play className="h-8 w-8 fill-white text-white scale-75 group-hover:scale-100 transition-transform" />
                            </div>
                          </div>
                          <div className="flex-1 flex flex-col justify-center space-y-3">
                            <h4 className="font-black text-base leading-snug line-clamp-2 group-hover:text-primary transition-colors">{video.title}</h4>
                            <div className="flex items-center justify-between text-[11px] font-black uppercase text-muted-foreground tracking-widest">
                              <span className="text-primary">{video.subject}</span>
                              <span>{video.duration}</span>
                            </div>
                            <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                              <div className="h-full bg-accent transition-all duration-1000" style={{ width: `${video.progress}%` }} />
                            </div>
                          </div>
                        </div>
                      </Card>
                    </Link>
                  ))}
                </div>
                <Button variant="ghost" className="w-full h-14 rounded-2xl text-primary font-black text-lg gap-3 hover:bg-primary/5 transition-all">
                  Explore More Picks <ChevronRight className="h-6 w-6" />
                </Button>
              </div>
            </section>

            {/* 5. Subject Video Grid */}
            <section className="space-y-10 pt-8">
              <div className="flex items-center justify-between">
                <h3 className="text-4xl font-black text-foreground tracking-tight">Ready to Discover</h3>
                <div className="flex items-center gap-3 bg-yellow-50 text-yellow-700 px-6 py-2 rounded-full border border-yellow-100 shadow-sm">
                  <Star className="h-6 w-6 fill-yellow-500 text-yellow-500" />
                  <span className="font-black text-sm uppercase tracking-widest">Showing {filteredVideos.length} Modules</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {filteredVideos.map((video) => (
                  <Card key={video.id} className="group rounded-[3rem] overflow-hidden border-none shadow-xl adventure-card-hover bg-white flex flex-col">
                    <div className="relative h-64">
                      <Image src={video.img} fill alt={video.title} className="object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute top-6 left-6">
                        <Badge className="bg-white/90 backdrop-blur-md text-primary border-none font-black px-5 py-2 rounded-full shadow-lg uppercase tracking-widest text-[10px]">
                          {video.subject}
                        </Badge>
                      </div>
                      <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Link href={`/learning/${video.id}`} className="bg-white p-6 rounded-full shadow-2xl scale-0 group-hover:scale-100 transition-transform duration-500">
                          <Play className="h-10 w-10 fill-primary text-primary translate-x-1" />
                        </Link>
                      </div>
                      {video.progress > 0 && (
                        <div className="absolute bottom-0 left-0 right-0 h-2 bg-black/20">
                          <div className="h-full bg-accent transition-all duration-1000" style={{ width: `${video.progress}%` }} />
                        </div>
                      )}
                    </div>
                    <CardContent className="p-8 space-y-6 flex-1 flex flex-col">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-muted-foreground flex items-center gap-2 uppercase tracking-widest">
                          <Clock className="h-4 w-4 text-primary" /> {video.duration}
                        </span>
                        <div className="flex items-center gap-2 text-xs font-black text-yellow-600 bg-yellow-50 px-3 py-1.5 rounded-xl border border-yellow-100">
                          <Star className="h-4 w-4 fill-yellow-600" /> {video.rating}
                        </div>
                      </div>
                      <h4 className="text-2xl font-black group-hover:text-primary transition-colors leading-tight tracking-tight flex-1">{video.title}</h4>
                      <p className="text-sm text-muted-foreground font-medium line-clamp-2">{video.description}</p>
                      
                      <div className="flex items-center justify-between pt-4">
                        <div className="flex -space-x-3">
                          {[1, 2, 3].map(i => (
                            <div key={i} className="h-10 w-10 rounded-full border-4 border-white bg-muted overflow-hidden shadow-sm">
                              <Image src={`https://picsum.photos/seed/user-${i}/50/50`} width={40} height={40} alt="User" />
                            </div>
                          ))}
                          <div className="h-10 w-10 rounded-full border-4 border-white bg-primary/10 flex items-center justify-center text-[10px] font-black text-primary backdrop-blur-sm">
                            +12
                          </div>
                        </div>
                        {video.progress === 100 ? (
                          <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-none gap-2 font-black px-4 py-2 rounded-xl transition-all">
                            <CheckCircle2 className="h-4 w-4" /> COMPLETED
                          </Badge>
                        ) : (
                          <Button asChild variant="default" className="rounded-2xl font-black text-sm h-12 px-8 shadow-xl shadow-primary/20 hover:scale-105 active:scale-95">
                            <Link href={`/learning/${video.id}`}>
                              {video.progress > 0 ? 'CONTINUE' : 'START NOW'}
                            </Link>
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
