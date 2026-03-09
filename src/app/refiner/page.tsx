
"use client"

import React, { useState } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet"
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
  Brain,
  CheckCircle2,
  BookOpen,
  FlaskConical
} from "lucide-react"
import { smartConceptRefinerExplanation, type SmartConceptRefinerExplanationOutput } from "@/ai/flows/smart-concept-refiner-explanation"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"

const curiositySparks = [
  {
    id: "spk-1",
    title: "Why do volcanoes erupt?",
    category: "Science Experiment",
    description: "Learn how pressure builds inside the Earth and causes volcanic eruptions.",
    icon: FlaskConical,
    color: "bg-orange-500",
    img: "https://picsum.photos/seed/volcano/400/250",
    fullContent: "Volcanoes are like giant safety valves for the Earth's internal heat. Deep underground, rocks melt into a thick liquid called magma. When gas bubbles form in this magma, pressure builds up—just like shaking a soda bottle. When the pressure is too high, it bursts through the Earth's crust, leading to an eruption!",
    experiment: "Build a Mini Volcano: Mix baking soda and red food coloring in a small container. Pour in vinegar and watch the 'magma' flow!"
  },
  {
    id: "spk-2",
    title: "Why is the Sky Blue?",
    category: "Interesting Fact",
    description: "Discover how sunlight interacts with Earth's atmosphere.",
    icon: Globe,
    color: "bg-blue-500",
    img: "https://picsum.photos/seed/sky/400/250",
    fullContent: "Sunlight looks white, but it's actually made of all the colors of the rainbow. As this light reaches Earth, it hits the gas molecules in our atmosphere. Blue light travels in shorter, smaller waves and is scattered more than the other colors, which is why we see a blue sky in every direction.",
    experiment: "Try this: On a clear day, look at the sky (never the sun!). Notice how it's deeper blue overhead and paler near the horizon where light has more air to pass through."
  },
  {
    id: "spk-3",
    title: "How Do Airplanes Fly?",
    category: "Innovation Story",
    description: "Understand lift, drag, and the science of flight.",
    icon: Rocket,
    color: "bg-purple-500",
    img: "https://picsum.photos/seed/flight/400/250",
    fullContent: "Flight works because of four forces: Lift, Weight, Thrust, and Drag. Airplane wings are curved on top, which makes air move faster over them. This creates lower pressure on top and higher pressure underneath, pushing the wing up—this is called Lift!",
    experiment: "Paper Wing Test: Hold a strip of paper just below your lips and blow across the top. Watch it lift up! This is Bernoulli's Principle in action."
  },
  {
    id: "spk-4",
    title: "The First Code",
    category: "Innovation Story",
    description: "Discover how Ada Lovelace became the world's first programmer.",
    icon: Brain,
    color: "bg-green-500",
    img: "https://picsum.photos/seed/code/400/250",
    fullContent: "Long before modern computers, Ada Lovelace saw that machines could do more than just math. She wrote the first algorithm for a machine called the Analytical Engine in the 1840s, making her the first person to realize that computers could create music, art, and more.",
    experiment: "Logic Challenge: Try to write down exact instructions for a friend to make a peanut butter sandwich. Be very specific—computers need perfectly clear steps!"
  }
]

export default function CuriosityBox() {
  const [topic, setTopic] = useState("")
  const [gradeLevel, setGradeLevel] = useState("8")
  const [interests, setInterests] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<SmartConceptRefinerExplanationOutput | null>(null)
  const [selectedSpark, setSelectedSpark] = useState<typeof curiositySparks[0] | null>(null)
  const [completedTasks, setCompletedTasks] = useState<string[]>([])
  const { toast } = useToast()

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

  const handleLearned = (id: string) => {
    if (completedTasks.includes(id)) return
    setCompletedTasks(prev => [...prev, id])
    setSelectedSpark(null)
    toast({
      title: "Great curiosity! 🎉",
      description: "+20 XP earned. Discovery logged!",
      className: "bg-pink-500 text-white border-none rounded-3xl",
    })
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
              <h2 className="text-4xl md:text-6xl font-black text-foreground font-headline tracking-tight leading-none">
                Curiosity is the start of every <span className="text-pink-500 italic">great discovery!</span> ✨
              </h2>
              <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-medium leading-relaxed">
                The world is full of mysteries waiting to be solved. Pick a spark or refine a tricky concept!
              </p>
            </section>

            {/* 2. Curiosity Sparks Grid */}
            <section className="space-y-6">
              <div className="flex items-center justify-between px-2">
                <h3 className="text-2xl font-black flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-pink-500" /> Daily Curiosity Sparks
                </h3>
                <div className="flex items-center gap-2 text-xs font-black text-muted-foreground uppercase tracking-widest">
                  <CheckCircle2 className="h-4 w-4 text-pink-500" />
                  {completedTasks.length} / {curiositySparks.length} Discovered
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {curiositySparks.map((spark) => (
                  <Card 
                    key={spark.id} 
                    className={`group rounded-3xl overflow-hidden border-none shadow-lg adventure-card-hover bg-white cursor-pointer transition-all ${
                      completedTasks.includes(spark.id) ? 'grayscale-[0.5] opacity-80' : ''
                    }`}
                    onClick={() => setSelectedSpark(spark)}
                  >
                    <div className="relative h-40">
                      <Image src={spark.img} fill alt={spark.title} className="object-cover transition-transform group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <div className="absolute top-3 left-3">
                        <div className={`h-10 w-10 rounded-xl ${spark.color} flex items-center justify-center text-white shadow-lg`}>
                          <spark.icon className="h-5 w-5" />
                        </div>
                      </div>
                      {completedTasks.includes(spark.id) && (
                        <div className="absolute top-3 right-3 bg-green-500 text-white p-1 rounded-full shadow-lg">
                          <CheckCircle2 className="h-4 w-4" />
                        </div>
                      )}
                    </div>
                    <CardContent className="p-6 space-y-3">
                      <Badge variant="outline" className="border-pink-200 text-pink-600 font-bold text-[10px] uppercase px-3 py-1">
                        {spark.category}
                      </Badge>
                      <h4 className="font-black text-lg leading-tight group-hover:text-pink-500 transition-colors">{spark.title}</h4>
                      <p className="text-xs text-muted-foreground font-medium line-clamp-2 leading-relaxed">{spark.description}</p>
                    </CardContent>
                    <CardFooter className="px-6 pb-6 pt-0">
                      <Button variant="ghost" className="w-full justify-between font-black text-xs text-pink-600 group-hover:bg-pink-50 rounded-xl px-4">
                        Explore <ChevronRight className="h-4 w-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </section>

            {/* 3. The Refiner Tool (Deep Dive) */}
            <section className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 bg-pink-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-pink-200">
                  <Brain className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-3xl font-black">Concept Refiner AI</h3>
                  <p className="text-sm font-bold text-muted-foreground italic">Turn tricky topics into simple adventures!</p>
                </div>
              </div>

              <Card className="rounded-[3rem] shadow-2xl border-none overflow-hidden bg-white">
                <CardContent className="p-8 md:p-12 space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-xs font-black flex items-center gap-2 uppercase tracking-widest text-pink-600 ml-1">
                        <Search className="h-4 w-4" /> Topic to Explore
                      </label>
                      <Input 
                        placeholder="e.g. Why is the sky blue? How do magnets work?" 
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="h-16 rounded-2xl border-2 border-pink-50 focus-visible:ring-pink-500 text-lg font-medium px-6 shadow-inner"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-xs font-black flex items-center gap-2 uppercase tracking-widest text-pink-600 ml-1">
                        <GraduationCap className="h-4 w-4" /> Grade Level
                      </label>
                      <Select value={gradeLevel} onValueChange={setGradeLevel}>
                        <SelectTrigger className="h-16 rounded-2xl border-2 border-pink-50 font-bold px-6 shadow-inner">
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
                    <label className="text-xs font-black flex items-center gap-2 uppercase tracking-widest text-pink-600 ml-1">
                      <Star className="h-4 w-4" /> Personalize with Interests
                    </label>
                    <Input 
                      placeholder="e.g. Minecraft, Cooking, Soccer, Drawing" 
                      value={interests}
                      onChange={(e) => setInterests(e.target.value)}
                      className="h-16 rounded-2xl border-2 border-pink-50 font-medium px-6 shadow-inner"
                    />
                    <p className="text-xs text-muted-foreground font-medium italic ml-1">We'll use these to create fun, relatable examples just for you!</p>
                  </div>

                  <Button 
                    onClick={handleRefine}
                    disabled={isLoading || !topic}
                    className="w-full h-16 bg-pink-500 hover:bg-pink-600 rounded-[1.5rem] text-xl font-black gap-3 shadow-2xl shadow-pink-200 transition-all active:scale-95 group"
                  >
                    {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : <Sparkles className="h-6 w-6 group-hover:rotate-12 transition-transform" />}
                    Ignite Curiosity
                  </Button>
                </CardContent>
              </Card>
            </section>

            {/* 4. AI Results Section */}
            {result && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-12">
                <Card className="rounded-[3rem] border-none shadow-2xl bg-white p-8 md:p-12 border-4 border-pink-50">
                  <CardHeader className="p-0 mb-10">
                    <div className="flex items-center gap-6">
                      <div className="h-16 w-16 bg-pink-100 rounded-[1.5rem] flex items-center justify-center text-pink-600 shadow-inner">
                        <Lightbulb className="h-8 w-8" />
                      </div>
                      <div>
                        <CardTitle className="text-4xl font-black text-pink-600 tracking-tight">The Discovery</CardTitle>
                        <Badge className="bg-pink-500 text-white border-none mt-2 px-4 py-1.5 rounded-full uppercase text-[10px] tracking-widest">Grade {gradeLevel} Explorer Level</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0 space-y-12">
                    <div className="bg-pink-50/50 rounded-[2.5rem] p-8 md:p-10 border-2 border-dashed border-pink-100 relative">
                      <p className="text-xl md:text-2xl leading-relaxed text-foreground font-medium tracking-tight">
                        {result.simplifiedExplanation}
                      </p>
                      <Sparkles className="absolute -top-4 -right-4 h-12 w-12 text-pink-200 opacity-50" />
                    </div>
                    
                    <div className="space-y-8">
                      <h4 className="text-3xl font-black text-foreground flex items-center gap-3 tracking-tight">
                        <Star className="h-8 w-8 text-yellow-500 fill-yellow-500 animate-pulse" /> Relatable Examples
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {result.relatableExamples.map((ex, i) => (
                          <div key={i} className="p-8 bg-white rounded-[2rem] border-2 border-pink-50 flex gap-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
                            <div className="h-12 w-12 rounded-2xl bg-pink-500 text-white flex items-center justify-center text-xl font-black shrink-0 shadow-lg group-hover:rotate-12 transition-transform">
                              {i + 1}
                            </div>
                            <p className="text-base md:text-lg font-medium leading-relaxed text-foreground/80">{ex}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-center pt-8">
                      <Button variant="outline" className="rounded-2xl h-14 px-10 border-4 border-pink-100 text-pink-600 font-black text-lg hover:bg-pink-50 gap-3 transition-all active:scale-95">
                        Share this Discovery <Globe className="h-6 w-6" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* 5. Curiosity Detail Sheet */}
            <Sheet open={!!selectedSpark} onOpenChange={() => setSelectedSpark(null)}>
              <SheetContent side="right" className="sm:max-w-2xl bg-white p-0 overflow-y-auto border-none">
                {selectedSpark && (
                  <div className="flex flex-col h-full">
                    {/* Accessibility headers */}
                    <SheetHeader className="sr-only">
                      <SheetTitle>{selectedSpark.title}</SheetTitle>
                      <SheetDescription>{selectedSpark.description}</SheetDescription>
                    </SheetHeader>

                    <div className="relative h-[300px] w-full">
                      <Image src={selectedSpark.img} fill alt={selectedSpark.title} className="object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                      <div className="absolute bottom-6 left-6 right-6">
                        <Badge className={`${selectedSpark.color} text-white border-none px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-3`}>
                          {selectedSpark.category}
                        </Badge>
                        <h2 className="text-4xl font-black text-white tracking-tight">{selectedSpark.title}</h2>
                      </div>
                    </div>

                    <div className="p-10 space-y-10">
                      <section className="space-y-4">
                        <h3 className="text-xl font-black flex items-center gap-2 text-pink-600">
                          <BookOpen className="h-6 w-6" /> The Explanation
                        </h3>
                        <p className="text-lg leading-relaxed text-muted-foreground font-medium italic">
                          "{selectedSpark.fullContent}"
                        </p>
                      </section>

                      <section className="space-y-4 bg-pink-50 p-8 rounded-[2rem] border-2 border-pink-100">
                        <h3 className="text-xl font-black flex items-center gap-2 text-pink-600">
                          <Beaker className="h-6 w-6" /> Mini Experiment
                        </h3>
                        <p className="text-lg font-bold leading-relaxed text-foreground">
                          {selectedSpark.experiment}
                        </p>
                      </section>

                      <div className="pt-6">
                        <Button 
                          onClick={() => handleLearned(selectedSpark.id)}
                          disabled={completedTasks.includes(selectedSpark.id)}
                          className={`w-full h-16 rounded-2xl text-xl font-black gap-3 shadow-2xl transition-all active:scale-95 ${
                            completedTasks.includes(selectedSpark.id) 
                              ? 'bg-green-100 text-green-700 hover:bg-green-100' 
                              : 'bg-pink-500 hover:bg-pink-600 shadow-pink-200'
                          }`}
                        >
                          {completedTasks.includes(selectedSpark.id) ? (
                            <>
                              <CheckCircle2 className="h-7 w-7" /> Discovery Logged
                            </>
                          ) : (
                            <>
                              <Zap className="h-7 w-7" /> I Learned Something New
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </SheetContent>
            </Sheet>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
