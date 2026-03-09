"use client"

import React, { useState } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { 
  Sparkles, 
  Lightbulb, 
  GraduationCap, 
  Star, 
  Search, 
  Loader2, 
  Beaker, 
  Atom, 
  Globe, 
  Rocket, 
  Telescope,
  ChevronRight,
  Zap,
  Brain
} from "lucide-react"
import { smartConceptRefinerExplanation, type SmartConceptRefinerExplanationOutput } from "@/ai/flows/smart-concept-refiner-explanation"
import Image from "next/image"

const curiositySparks = [
  {
    id: "spk-1",
    title: "Why do volcanoes erupt?",
    category: "Science Experiment",
    description: "Build a miniature baking soda volcano and learn about pressure.",
    icon: Zap,
    color: "bg-orange-500",
    img: "https://picsum.photos/seed/volcano/400/250"
  },
  {
    id: "spk-2",
    title: "The First Code",
    category: "Innovation Story",
    description: "Discover how Ada Lovelace became the world's first programmer.",
    icon: Rocket,
    color: "bg-blue-500",
    img: "https://picsum.photos/seed/ada/400/250"
  },
  {
    id: "spk-3",
    title: "The Multiverse Theory",
    category: "Mini Research",
    description: "Is there another YOU in another universe? Dive into the theories.",
    icon: Telescope,
    color: "bg-purple-500",
    img: "https://picsum.photos/seed/multiverse/400/250"
  },
  {
    id: "spk-4",
    title: "How Ants Talk",
    category: "Interesting Fact",
    description: "They don't have phones, but they have chemistry! Learn about pheromones.",
    icon: Brain,
    color: "bg-green-500",
    img: "https://picsum.photos/seed/ants/400/250"
  }
]

export default function CuriosityBox() {
  const [topic, setTopic] = useState("")
  const [gradeLevel, setGradeLevel] = useState("8")
  const [interests, setInterests] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<SmartConceptRefinerExplanationOutput | null>(null)

  const handleRefine = async () => {
    if (!topic.trim()) return
    setIsLoading(true)
    try {
      const response = await smartConceptRefinerExplanation({
        topic,
        gradeLevel: parseInt(gradeLevel),
        studentInterests: interests ? interests.split(',').map(i => i.trim()) : []
      })
      setResult(response)
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-[#fdf2f8] w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-bold text-pink-600 flex items-center gap-2">
                <Lightbulb className="h-6 w-6" /> Curiosity Box
              </h1>
            </div>
          </header>

          <main className="p-6 md:p-10 max-w-6xl mx-auto space-y-12 w-full">
            {/* 1. Hero Section */}
            <section className="text-center space-y-4">
              <Badge variant="secondary" className="bg-pink-100 text-pink-700 border-none px-6 py-2 rounded-full font-black uppercase tracking-widest text-xs">
                Quest for Knowledge
              </Badge>
              <h2 className="text-4xl md:text-6xl font-black text-foreground font-headline tracking-tight">
                Curiosity is the beginning of <span className="text-pink-500 italic">discovery!</span> ✨
              </h2>
              <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-medium">
                The world is full of mysteries waiting to be solved. Pick a spark or refine a tricky concept!
              </p>
            </section>

            {/* 2. Curiosity Sparks Grid */}
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-black flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-pink-500" /> Daily Curiosity Sparks
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {curiositySparks.map((spark) => (
                  <Card key={spark.id} className="group rounded-3xl overflow-hidden border-none shadow-lg adventure-card-hover bg-white cursor-pointer" onClick={() => setTopic(spark.title)}>
                    <div className="relative h-40">
                      <Image src={spark.img} fill alt={spark.title} className="object-cover transition-transform group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute top-3 left-3">
                        <div className={`h-8 w-8 rounded-lg ${spark.color} flex items-center justify-center text-white shadow-lg`}>
                          <spark.icon className="h-4 w-4" />
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-5 space-y-2">
                      <Badge variant="outline" className="border-pink-200 text-pink-600 font-bold text-[10px] uppercase">
                        {spark.category}
                      </Badge>
                      <h4 className="font-black text-lg leading-tight group-hover:text-pink-500 transition-colors">{spark.title}</h4>
                      <p className="text-xs text-muted-foreground font-medium line-clamp-2">{spark.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* 3. The Refiner Tool (Deep Dive) */}
            <section className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-pink-500 rounded-xl flex items-center justify-center text-white shadow-lg">
                  <Brain className="h-6 w-6" />
                </div>
                <h3 className="text-3xl font-black">Concept Refiner AI</h3>
              </div>

              <Card className="rounded-[2.5rem] shadow-2xl border-none overflow-hidden bg-white/80 backdrop-blur-xl">
                <CardContent className="p-8 md:p-12 space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-sm font-black flex items-center gap-2 uppercase tracking-widest text-pink-600">
                        <Search className="h-4 w-4" /> Topic to Explore
                      </label>
                      <Input 
                        placeholder="e.g. Why is the sky blue? How do magnets work?" 
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="h-14 rounded-2xl border-2 border-pink-50 focus-visible:ring-pink-500 text-lg font-medium px-6 shadow-inner"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-black flex items-center gap-2 uppercase tracking-widest text-pink-600">
                        <GraduationCap className="h-4 w-4" /> Grade Level
                      </label>
                      <Select value={gradeLevel} onValueChange={setGradeLevel}>
                        <SelectTrigger className="h-14 rounded-2xl border-2 border-pink-50 font-bold px-6 shadow-inner">
                          <SelectValue placeholder="Select Grade" />
                        </SelectTrigger>
                        <SelectContent>
                          {[7, 8, 9, 10, 11, 12].map(g => (
                            <SelectItem key={g} value={g.toString()}>Grade {g}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-black flex items-center gap-2 uppercase tracking-widest text-pink-600">
                      <Star className="h-4 w-4" /> Personalize with Interests
                    </label>
                    <Input 
                      placeholder="e.g. Minecraft, Cooking, Soccer, Drawing" 
                      value={interests}
                      onChange={(e) => setInterests(e.target.value)}
                      className="h-14 rounded-2xl border-2 border-pink-50 font-medium px-6 shadow-inner"
                    />
                    <p className="text-xs text-muted-foreground font-medium italic">We'll use these to create fun, relatable examples just for you!</p>
                  </div>

                  <Button 
                    onClick={handleRefine}
                    disabled={isLoading || !topic}
                    className="w-full h-16 bg-pink-500 hover:bg-pink-600 rounded-2xl text-xl font-black gap-3 shadow-xl shadow-pink-200 transition-all active:scale-95 group"
                  >
                    {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : <Sparkles className="h-6 w-6 group-hover:rotate-12 transition-transform" />}
                    Ignite Curiosity
                  </Button>
                </CardContent>
              </Card>
            </section>

            {/* 4. Results Section */}
            {result && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-12">
                <Card className="rounded-[3rem] border-none shadow-2xl bg-gradient-to-br from-white via-white to-pink-50 p-8 md:p-12">
                  <CardHeader className="p-0 mb-8">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 bg-pink-100 rounded-2xl flex items-center justify-center text-pink-600">
                        <Lightbulb className="h-7 w-7" />
                      </div>
                      <div>
                        <CardTitle className="text-3xl font-black text-pink-600">The Discovery</CardTitle>
                        <Badge className="bg-pink-500 text-white border-none mt-1">Grade {gradeLevel} Friendly</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0 space-y-10">
                    <div className="bg-white rounded-[2rem] p-8 shadow-inner border-2 border-pink-50/50">
                      <p className="text-xl leading-relaxed text-foreground/90 font-medium">
                        {result.simplifiedExplanation}
                      </p>
                    </div>
                    
                    <div className="space-y-6">
                      <h4 className="text-2xl font-black text-foreground flex items-center gap-3">
                        <Star className="h-6 w-6 text-yellow-500 fill-yellow-500 animate-pulse" /> Relatable Examples
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {result.relatableExamples.map((ex, i) => (
                          <div key={i} className="p-6 bg-white rounded-3xl border-2 border-dashed border-pink-100 flex gap-4 shadow-sm hover:shadow-md transition-shadow">
                            <div className="h-10 w-10 rounded-full bg-pink-500 text-white flex items-center justify-center text-lg font-black shrink-0">
                              {i + 1}
                            </div>
                            <p className="text-sm font-medium leading-relaxed">{ex}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-center pt-6">
                      <Button variant="outline" className="rounded-2xl h-12 px-8 border-2 border-pink-200 text-pink-600 font-bold hover:bg-pink-50 gap-2">
                        Share Discovery <Globe className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
