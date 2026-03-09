"use client"

import React from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Play, Clock, BookOpen, Star, Filter } from "lucide-react"
import Image from "next/image"

const modules = [
  { id: 1, title: "Life in the Deep Ocean", category: "Biology", time: "45m", level: "Intermediate", rating: 4.8, img: "https://picsum.photos/seed/marine/400/250" },
  { id: 2, title: "The Martian Frontier", category: "Space", time: "60m", level: "Advanced", rating: 5.0, img: "https://picsum.photos/seed/mars/400/250" },
  { id: 3, title: "Renaissance Masters", category: "History", time: "30m", level: "Beginner", rating: 4.5, img: "https://picsum.photos/seed/art/400/250" },
  { id: 4, title: "Coding with Python", category: "Tech", time: "55m", level: "Beginner", rating: 4.9, img: "https://picsum.photos/seed/code/400/250" },
  { id: 5, title: "Sustainable Energy", category: "Science", time: "40m", level: "Intermediate", rating: 4.7, img: "https://picsum.photos/seed/eco/400/250" },
  { id: 6, title: "Ancient Civilizations", category: "History", time: "50m", level: "Beginner", rating: 4.6, img: "https://picsum.photos/seed/rome/400/250" },
]

export default function LearningHub() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-bold text-primary flex items-center gap-2">
                <BookOpen className="h-6 w-6" /> Learning Hub
              </h1>
            </div>
          </header>

          <main className="p-6 md:p-10 space-y-8 max-w-7xl mx-auto">
            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                  placeholder="What would you like to learn today?" 
                  className="pl-12 h-12 rounded-2xl bg-white border-none shadow-sm"
                />
              </div>
              <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                <Button variant="outline" className="rounded-xl border-none shadow-sm bg-white gap-2">
                  <Filter className="h-4 w-4" /> Filters
                </Button>
                {["Biology", "Space", "History", "Tech"].map(cat => (
                  <Button key={cat} variant="ghost" className="rounded-xl bg-white/50 hover:bg-primary hover:text-white transition-colors">
                    {cat}
                  </Button>
                ))}
              </div>
            </div>

            {/* Featured Section */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Star className="h-6 w-6 text-yellow-500 fill-yellow-500" /> Featured Quest
                </h3>
                <Card className="group overflow-hidden rounded-3xl border-none shadow-2xl relative h-96">
                  <Image 
                    src="https://picsum.photos/seed/featured/1200/800" 
                    fill 
                    alt="Featured" 
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8 text-white space-y-4">
                    <Badge className="bg-accent text-white border-none">Topic of the Month</Badge>
                    <h2 className="text-4xl font-black font-headline leading-tight">Climate Change: The Global Mission</h2>
                    <p className="max-w-xl text-lg opacity-80">Join explorers worldwide to understand our planet and how you can make a difference.</p>
                    <Button className="bg-primary hover:bg-primary/90 h-12 px-8 rounded-xl font-bold gap-2">
                      <Play className="h-5 w-5 fill-white" /> Start Quest
                    </Button>
                  </div>
                </Card>
              </div>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold mb-6">Continue Learning</h3>
                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <Card key={i} className="rounded-2xl border-none shadow-md adventure-card-hover overflow-hidden">
                      <div className="flex p-3 gap-4">
                        <div className="relative h-20 w-24 shrink-0 rounded-lg overflow-hidden">
                          <Image src={`https://picsum.photos/seed/mod-${i}/200/200`} fill alt="Lesson" className="object-cover" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <h4 className="font-bold text-sm line-clamp-1">Human Anatomy 101</h4>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" /> 12m left
                          </div>
                          <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden mt-2">
                            <div className="h-full bg-primary" style={{ width: '65%' }} />
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </section>

            {/* Grid of Modules */}
            <section>
              <h3 className="text-2xl font-bold mb-6">Explore by Topic</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {modules.map((m) => (
                  <Card key={m.id} className="group rounded-3xl overflow-hidden border-none shadow-lg adventure-card-hover">
                    <div className="relative h-48">
                      <Image src={m.img} fill alt={m.title} className="object-cover" />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-white/90 backdrop-blur text-primary border-none font-bold">{m.category}</Badge>
                      </div>
                      <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="bg-white p-4 rounded-full shadow-xl transform scale-0 group-hover:scale-100 transition-transform duration-300">
                          <Play className="h-6 w-6 fill-primary text-primary" />
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-muted-foreground flex items-center gap-1 uppercase tracking-wider">
                          <Clock className="h-3 w-3" /> {m.time}
                        </span>
                        <div className="flex items-center gap-1 text-xs font-bold text-yellow-600 bg-yellow-50 px-2 py-0.5 rounded-full">
                          <Star className="h-3 w-3 fill-yellow-600" /> {m.rating}
                        </div>
                      </div>
                      <h4 className="text-lg font-bold group-hover:text-primary transition-colors">{m.title}</h4>
                      <p className="text-sm text-muted-foreground">Skill level: <span className="text-foreground font-medium">{m.level}</span></p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="mt-10 text-center">
                <Button variant="outline" className="rounded-2xl px-10 h-14 font-bold border-2 border-primary/20 hover:border-primary hover:bg-transparent text-primary">
                  View More Modules
                </Button>
              </div>
            </section>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
