import React from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Flame, Trophy, Star, BookOpen, ArrowRight, Play, Rocket } from "lucide-react"
import Image from "next/image"

export default function Dashboard() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-bold text-primary">Adventure Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-yellow-100 text-yellow-700 px-3 py-1.5 rounded-full font-bold">
                <Flame className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                <span>7 Day Streak</span>
              </div>
              <div className="flex items-center gap-2 bg-purple-100 text-purple-700 px-3 py-1.5 rounded-full font-bold">
                <Trophy className="h-5 w-5 fill-purple-500 text-purple-500" />
                <span>2,450 XP</span>
              </div>
            </div>
          </header>

          <main className="p-6 md:p-10 space-y-8 max-w-7xl mx-auto">
            {/* Welcome Section */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-accent p-8 md:p-12 text-white shadow-xl">
              <div className="relative z-10 max-w-2xl">
                <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-none">Rank: Intermediate Explorer</Badge>
                <h2 className="text-3xl md:text-5xl font-bold mb-4 font-headline">Welcome back, Alex! 👋</h2>
                <p className="text-lg opacity-90 mb-8">Your next mission awaits in the Ocean Biology module. You're 85% through your weekly goal!</p>
                <div className="flex flex-wrap gap-4">
                  <Button className="bg-white text-primary hover:bg-white/90 font-bold rounded-xl h-12 px-8">
                    Continue Quest
                  </Button>
                  <Button variant="outline" className="border-white text-white hover:bg-white/10 font-bold rounded-xl h-12 px-8">
                    View Planner
                  </Button>
                </div>
              </div>
              <div className="absolute right-0 bottom-0 top-0 w-1/3 hidden lg:block opacity-20">
                <Rocket className="w-full h-full p-10 rotate-12" />
              </div>
            </section>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="adventure-card-hover border-none shadow-md">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Weekly Goal</CardTitle>
                  <Star className="h-4 w-4 text-yellow-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12/15 Modules</div>
                  <Progress value={80} className="mt-4 h-2 bg-muted [&>div]:bg-primary" />
                </CardContent>
              </Card>
              <Card className="adventure-card-hover border-none shadow-md">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">New Achievements</CardTitle>
                  <Trophy className="h-4 w-4 text-purple-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4 Unlocked</div>
                  <div className="flex gap-1 mt-4">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center">
                        <Star className="h-4 w-4 text-accent" />
                      </div>
                    ))}
                    <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs">+1</div>
                  </div>
                </CardContent>
              </Card>
              <Card className="adventure-card-hover border-none shadow-md">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Learning Time</CardTitle>
                  <Flame className="h-4 w-4 text-orange-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">8.5 Hours</div>
                  <p className="text-xs text-muted-foreground mt-2 font-medium text-green-600">+12% from last week</p>
                </CardContent>
              </Card>
            </div>

            {/* Current Missions */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold flex items-center gap-2">
                  <BookOpen className="h-6 w-6 text-primary" />
                  Your Missions
                </h3>
                <Button variant="link" className="text-primary font-bold">
                  All Missions <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { 
                    id: 'space', 
                    title: "Voyage to Mars", 
                    subject: "Astrophysics", 
                    progress: 45, 
                    img: "https://picsum.photos/seed/space-1/600/400",
                    color: "bg-blue-500"
                  },
                  { 
                    id: 'ocean', 
                    title: "Abyssal Discovery", 
                    subject: "Marine Biology", 
                    progress: 72, 
                    img: "https://picsum.photos/seed/ocean-1/600/400",
                    color: "bg-teal-500"
                  },
                  { 
                    id: 'history', 
                    title: "Secrets of the Pharaohs", 
                    subject: "History", 
                    progress: 10, 
                    img: "https://picsum.photos/seed/history-1/600/400",
                    color: "bg-orange-500"
                  },
                ].map((mission) => (
                  <Card key={mission.id} className="overflow-hidden border-none shadow-lg adventure-card-hover group">
                    <div className="relative h-48 w-full overflow-hidden">
                      <Image 
                        src={mission.img} 
                        fill 
                        alt={mission.title} 
                        className="object-cover transition-transform duration-500 group-hover:scale-110" 
                        data-ai-hint="learning adventure"
                      />
                      <div className="absolute inset-0 bg-black/20" />
                      <div className="absolute top-4 left-4">
                        <Badge className={`${mission.color} text-white border-none`}>{mission.subject}</Badge>
                      </div>
                      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur rounded-full p-3 shadow-lg transform translate-y-20 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <Play className="h-5 w-5 fill-primary text-primary" />
                      </div>
                    </div>
                    <CardContent className="p-5">
                      <h4 className="font-bold text-lg mb-2">{mission.title}</h4>
                      <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                        <span>Progress</span>
                        <span className="font-bold text-primary">{mission.progress}%</span>
                      </div>
                      <Progress value={mission.progress} className="h-2" />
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
