"use client"

import React, { useState, useRef, useEffect } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Palette, 
  Pencil, 
  Eraser, 
  Type, 
  Shapes, 
  Download, 
  Save, 
  Undo2, 
  Redo2, 
  Brush, 
  Sparkles, 
  Stamp,
  Trash2,
  Maximize2,
  ChevronRight,
  LayoutTemplate,
  Star,
  Zap,
  MousePointer2
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const colors = [
  "#000000", "#ffffff", "#ef4444", "#f97316", "#f59e0b", 
  "#10b981", "#06b6d4", "#3b82f6", "#6366f1", "#8b5cf6", "#ec4899"
]

const brushSizes = [2, 5, 10, 20, 40]

const templates = [
  { id: 'solar', title: 'Solar System', icon: Sparkles, color: 'bg-indigo-500', hint: 'Draw the orbits and planets!' },
  { id: 'body', title: 'Human Body', icon: Zap, color: 'bg-red-500', hint: 'Label the major organs.' },
  { id: 'water', title: 'Water Cycle', icon: Palette, color: 'bg-blue-500', hint: 'Show evaporation and rain.' },
  { id: 'food', title: 'Food Chain', icon: ChevronRight, color: 'bg-green-500', hint: 'Connect producers to consumers.' }
]

const challenges = [
  { id: 'ch1', title: "Draw the Water Cycle", xp: 300, icon: "💧" },
  { id: 'ch2', title: "Create a Space Poster", xp: 450, icon: "🚀" },
  { id: 'ch3', title: "Food Chain Diagram", xp: 250, icon: "🦁" }
]

export default function ArtStudio() {
  const [tool, setTool] = useState<'pencil' | 'brush' | 'eraser'>('pencil')
  const [color, setColor] = useState("#3b82f6")
  const [size, setSize] = useState(5)
  const [isDrawing, setIsDrawing] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const contextRef = useRef<CanvasRenderingContext2D | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Set canvas resolution
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * 2
    canvas.height = rect.height * 2
    
    const context = canvas.getContext("2d")
    if (!context) return
    context.scale(2, 2)
    context.lineCap = "round"
    context.lineJoin = "round"
    context.strokeStyle = color
    context.lineWidth = size
    contextRef.current = context

    // Initial background
    context.fillStyle = "white"
    context.fillRect(0, 0, canvas.width, canvas.height)
  }, [])

  useEffect(() => {
    if (contextRef.current) {
      contextRef.current.strokeStyle = tool === 'eraser' ? '#ffffff' : color
      contextRef.current.lineWidth = size
    }
  }, [color, size, tool])

  const getCoordinates = (event: any) => {
    const canvas = canvasRef.current
    if (!canvas) return { offsetX: 0, offsetY: 0 }
    
    const rect = canvas.getBoundingClientRect()
    const clientX = event.touches ? event.touches[0].clientX : event.clientX
    const clientY = event.touches ? event.touches[0].clientY : event.clientY
    
    return {
      offsetX: clientX - rect.left,
      offsetY: clientY - rect.top
    }
  }

  const startDrawing = (event: React.MouseEvent | React.TouchEvent) => {
    const { offsetX, offsetY } = getCoordinates(event.nativeEvent)
    contextRef.current?.beginPath()
    contextRef.current?.moveTo(offsetX, offsetY)
    setIsDrawing(true)
  }

  const draw = (event: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return
    const { offsetX, offsetY } = getCoordinates(event.nativeEvent)
    contextRef.current?.lineTo(offsetX, offsetY)
    contextRef.current?.stroke()
  }

  const endDrawing = () => {
    contextRef.current?.closePath()
    setIsDrawing(false)
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    const context = contextRef.current
    if (canvas && context) {
      context.fillStyle = "white"
      context.fillRect(0, 0, canvas.width, canvas.height)
      toast({ title: "Canvas Cleared!", description: "Starting fresh with a new vision." })
    }
  }

  const handleSave = () => {
    toast({ 
      title: "Artwork Saved!", 
      description: "Successfully added to your Explorer Portfolio. +50 XP earned!",
      className: "bg-indigo-600 text-white rounded-2xl"
    })
  }

  const handleDownload = () => {
    const canvas = canvasRef.current
    if (canvas) {
      const link = document.createElement('a')
      link.download = 'my-masterpiece.png'
      link.href = canvas.toDataURL()
      link.click()
      toast({ title: "Masterpiece Exported!", description: "High-resolution image saved to your device." })
    }
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-[#f5f3ff] w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/70 backdrop-blur-md sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-bold text-indigo-700 flex items-center gap-2">
                <Palette className="h-6 w-6" /> Creativity Studio
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="rounded-xl font-bold gap-2 bg-white border-indigo-100 hover:bg-indigo-50" onClick={handleDownload}>
                <Download className="h-4 w-4" /> Export
              </Button>
              <Button size="sm" className="rounded-xl font-bold gap-2 bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200" onClick={handleSave}>
                <Save className="h-4 w-4" /> Save Project
              </Button>
            </div>
          </header>

          <main className="p-6 md:p-8 max-w-7xl mx-auto space-y-6 w-full h-[calc(100vh-4rem)] flex flex-col">
            <div className="text-center space-y-1">
              <h2 className="text-3xl font-black text-indigo-900 tracking-tight">Create. Imagine. <span className="text-indigo-500 italic">Express your ideas!</span> 🎨</h2>
              <p className="text-muted-foreground font-medium text-sm">Use the tools below to design your learning poster or diagram.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 overflow-hidden">
              {/* Left Toolbar */}
              <Card className="lg:col-span-1 flex lg:flex-col gap-3 p-3 rounded-[2rem] shadow-xl border-none bg-white h-fit self-center lg:self-start">
                {[
                  { id: 'pencil', icon: Pencil, label: 'Pencil' },
                  { id: 'brush', icon: Brush, label: 'Brush' },
                  { id: 'eraser', icon: Eraser, label: 'Eraser' },
                ].map((t) => (
                  <Button 
                    key={t.id}
                    variant={tool === t.id ? 'default' : 'ghost'} 
                    size="icon" 
                    className={`h-12 w-12 rounded-2xl transition-all ${tool === t.id ? 'bg-indigo-600 scale-110 shadow-lg' : 'hover:bg-indigo-50'}`}
                    onClick={() => setTool(t.id as any)}
                    title={t.label}
                  >
                    <t.icon className="h-6 w-6" />
                  </Button>
                ))}
                <div className="h-px bg-muted w-full my-1 hidden lg:block" />
                <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl hover:bg-indigo-50">
                  <Type className="h-6 w-6" />
                </Button>
                <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl hover:bg-indigo-50">
                  <Shapes className="h-6 w-6" />
                </Button>
                <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl hover:bg-red-50 text-red-500" onClick={clearCanvas}>
                  <Trash2 className="h-6 w-6" />
                </Button>
              </Card>

              {/* Main Canvas Area */}
              <div className="lg:col-span-8 flex flex-col gap-4 h-full">
                <Card className="flex-1 rounded-[3rem] shadow-2xl overflow-hidden bg-white border-8 border-white/80 relative cursor-crosshair">
                  <canvas
                    ref={canvasRef}
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={endDrawing}
                    onMouseLeave={endDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={endDrawing}
                    className="w-full h-full touch-none"
                  />
                  <div className="absolute top-6 right-6 flex flex-col gap-3">
                    <Button size="icon" variant="secondary" className="rounded-xl shadow-lg bg-white/90 hover:bg-white"><Undo2 /></Button>
                    <Button size="icon" variant="secondary" className="rounded-xl shadow-lg bg-white/90 hover:bg-white"><Redo2 /></Button>
                    <Button size="icon" variant="secondary" className="rounded-xl shadow-lg bg-white/90 hover:bg-white"><Maximize2 /></Button>
                  </div>
                </Card>

                {/* Bottom Tools */}
                <Card className="bg-white p-4 rounded-[2.5rem] shadow-lg flex flex-wrap items-center justify-between border-none">
                  <div className="flex gap-2">
                    {colors.map((c) => (
                      <button
                        key={c}
                        onClick={() => setColor(c)}
                        className={`h-8 w-8 rounded-full border-2 transition-transform hover:scale-125 ${color === c ? 'border-indigo-600 scale-125 shadow-md' : 'border-white'}`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Brush Size</span>
                    <div className="flex items-center gap-3">
                      {brushSizes.map((s) => (
                        <button
                          key={s}
                          onClick={() => setSize(s)}
                          className={`rounded-full transition-all hover:bg-indigo-100 ${size === s ? 'bg-indigo-200 ring-4 ring-indigo-50' : 'bg-muted'}`}
                          style={{ width: `${10 + s/3}px`, height: `${10 + s/3}px` }}
                        />
                      ))}
                    </div>
                  </div>
                </Card>
              </div>

              {/* Design Panel */}
              <div className="lg:col-span-3 flex flex-col gap-5 h-full overflow-y-auto pr-1">
                <Card className="rounded-[2.5rem] border-none shadow-xl bg-white p-5 space-y-4">
                  <h3 className="text-sm font-black flex items-center gap-2 uppercase tracking-widest text-indigo-700">
                    <LayoutTemplate className="h-4 w-4" /> Templates
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {templates.map((temp) => (
                      <button 
                        key={temp.id}
                        className="group flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-indigo-50 transition-all border border-transparent hover:border-indigo-100"
                        onClick={() => toast({ title: "Template Applied", description: `You are now designing: ${temp.title}` })}
                      >
                        <div className={`h-10 w-10 rounded-xl ${temp.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                          <temp.icon className="h-5 w-5" />
                        </div>
                        <span className="text-[9px] font-black uppercase text-center leading-tight text-muted-foreground">{temp.title}</span>
                      </button>
                    ))}
                  </div>
                </Card>

                <Card className="rounded-[2.5rem] border-none shadow-xl bg-gradient-to-br from-indigo-600 to-indigo-800 text-white p-6 space-y-5">
                  <h3 className="text-sm font-black flex items-center gap-2 uppercase tracking-widest text-white/90">
                    <Star className="h-4 w-4 fill-white" /> Challenges
                  </h3>
                  <div className="space-y-3">
                    {challenges.map((ch) => (
                      <div key={ch.id} className="bg-white/10 p-4 rounded-2xl border border-white/20 hover:bg-white/20 transition-all cursor-pointer group">
                        <div className="flex justify-between items-start mb-1">
                          <span className="text-xl">{ch.icon}</span>
                          <Badge className="bg-white text-indigo-700 border-none text-[8px] font-black px-2">{ch.xp} XP</Badge>
                        </div>
                        <h4 className="font-bold text-xs leading-tight group-hover:underline">{ch.title}</h4>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="rounded-[2.5rem] border-none shadow-xl bg-white p-5 space-y-4">
                  <h3 className="text-sm font-black flex items-center gap-2 uppercase tracking-widest text-orange-600">
                    <Stamp className="h-4 w-4" /> Stickers
                  </h3>
                  <div className="grid grid-cols-3 gap-3">
                    {["🚀", "🧬", "🦕", "⚛️", "🌍", "🏆", "🌟", "📚", "🎨"].map((emoji, i) => (
                      <div key={i} className="h-10 w-10 bg-muted/50 rounded-xl flex items-center justify-center text-xl hover:scale-125 transition-all cursor-pointer hover:bg-indigo-50">
                        {emoji}
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
