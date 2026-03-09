"use client"

import React, { useState } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Lightbulb, GraduationCap, Star, Search, Loader2 } from "lucide-react"
import { smartConceptRefinerExplanation, type SmartConceptRefinerExplanationOutput } from "@/ai/flows/smart-concept-refiner-explanation"

export default function ConceptRefiner() {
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
      <div className="flex min-h-screen bg-background w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-bold text-primary flex items-center gap-2">
                <Lightbulb className="h-6 w-6" /> Concept Refiner
              </h1>
            </div>
          </header>

          <main className="p-6 md:p-10 max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <Badge className="bg-accent text-white border-none px-4 py-1 mb-2">Smart AI Tool</Badge>
              <h2 className="text-4xl font-black text-foreground font-headline">Make the Complex... Simple!</h2>
              <p className="text-muted-foreground text-lg">Enter a tricky topic and we'll break it down just for you.</p>
            </div>

            <Card className="rounded-3xl shadow-xl border-none overflow-hidden">
              <CardContent className="p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold flex items-center gap-2">
                      <Search className="h-4 w-4 text-primary" /> Topic to Explain
                    </label>
                    <Input 
                      placeholder="e.g. Photosynthesis, Dark Matter, GDP" 
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="h-12 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-primary" /> Your Grade Level
                    </label>
                    <Select value={gradeLevel} onValueChange={setGradeLevel}>
                      <SelectTrigger className="h-12 rounded-xl">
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

                <div className="space-y-2">
                  <label className="text-sm font-bold flex items-center gap-2">
                    <Star className="h-4 w-4 text-accent" /> Your Interests (Optional)
                  </label>
                  <Input 
                    placeholder="e.g. Video games, soccer, cooking, space" 
                    value={interests}
                    onChange={(e) => setInterests(e.target.value)}
                    className="h-12 rounded-xl"
                  />
                  <p className="text-xs text-muted-foreground">We'll use these to make examples more relatable!</p>
                </div>

                <Button 
                  onClick={handleRefine}
                  disabled={isLoading || !topic}
                  className="w-full h-14 bg-primary hover:bg-primary/90 rounded-2xl text-lg font-bold gap-2 shadow-lg shadow-primary/20"
                >
                  {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
                  Refine Concept
                </Button>
              </CardContent>
            </Card>

            {result && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <Card className="rounded-3xl border-none shadow-xl bg-gradient-to-br from-white to-accent/5">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-primary">
                      <Sparkles className="h-5 w-5" /> The Simple Truth
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <p className="text-lg leading-relaxed text-foreground/90 font-medium">
                      {result.simplifiedExplanation}
                    </p>
                    
                    <div className="space-y-4">
                      <h4 className="font-bold text-foreground flex items-center gap-2">
                        <Star className="h-4 w-4 text-yellow-500" /> Relatable Examples
                      </h4>
                      <div className="grid grid-cols-1 gap-3">
                        {result.relatableExamples.map((ex, i) => (
                          <div key={i} className="p-4 bg-white rounded-2xl border-2 border-primary/5 flex gap-3 shadow-sm">
                            <div className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold shrink-0 mt-1">
                              {i + 1}
                            </div>
                            <p className="text-sm">{ex}</p>
                          </div>
                        ))}
                      </div>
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
