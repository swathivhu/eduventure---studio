"use client"

import React, { useState, useRef, useEffect } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Palette, 
  Pencil, 
  Eraser, 
  Type, 
  Image as ImageIcon, 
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
  { title: "Draw the Water Cycle", xp: 300, icon: "💧" },
  { title: "Create a Space Poster", xp: 450, icon: "🚀" },
  { title: "Food Chain Diagram", xp: 250, icon: "🦁" }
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
    canvas.width = canvas.offsetWidth * 2
    canvas.height = canvas.offsetHeight * 2
    canvas.style.width = `${canvas.offsetWidth}px`
    canvas.style.height = `${canvas.offsetHeight}px`

    const context = canvas.getContext("2d")
    if (!context) return
    context.scale(2, 2)
    context.lineCap = "round"
    context.strokeStyle = color
    context.lineWidth = size
    contextRef.current = context

    // Fill background white
    context.fillStyle = "white"
    context.fillRect(0, 0, canvas.width, canvas.height)
  }, [])

  useEffect(() => {
    if (contextRef.current) {
      contextRef.current.strokeStyle = tool === 'eraser' ? '#ffffff' : color
      contextRef.current.lineWidth = size
    }
  }, [color, size, tool])

  const startDrawing = ({ nativeEvent }: React.MouseEvent | React.TouchEvent) => {
    const { offsetX, offsetY } = getCoordinates(nativeEvent)
    contextRef.current?.beginPath()
    contextRef.current?.moveTo(offsetX, offsetY)
    setIsDrawing(true)
  }

  const draw = ({ nativeEvent }: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return
    const { offsetX, offsetY } = getCoordinates(nativeEvent)
    contextRef.current?.lineTo(offsetX, offsetY)
    contextRef.current?.stroke()
  }

  const endDrawing = () => {
    contextRef.current?.closePath()
    setIsDrawing(false)
  }

  const getCoordinates = (event: any) => {
    if (event.touches && event.touches[0]) {
      const rect = canvasRef.current?.getBoundingClientRect()
      return {
        offsetX: event.touches[0].clientX - (rect?.left || 0),
        offsetY: event.touches[0].clientY - (rect?.top || 0)
      }
    }
    return {
      offsetX: event.offsetX,
      offsetY: event.offsetY
    }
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
    toast({ title: "Artwork Saved!", description: "Added to your Explorer Portfolio." })
  }

  const handleDownload = () => {
    const canvas = canvasRef.current
    if (canvas) {
      const link = document.createElement('a')
      link.download = 'my-masterpiece.png'
      link.href = canvas.toDataURL()
      link.click()
      toast({ title: "Masterpiece Downloaded!", description: "Check your downloads folder." })
    }
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-[#f0f9ff] w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-bold text-indigo-600 flex items-center gap-2">
                <Palette className="h-6 w-6" /> Art & Creativity Studio
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="rounded-xl font-bold gap-2 bg-white" onClick={handleDownload}>
                <Download className="h-4 w-4" /> Export
              </Button>
              <Button size="sm" className="rounded-xl font-bold gap-2 bg-indigo-600 hover:bg-indigo-700" onClick={handleSave}>
                <Save className="h-4 w-4" /> Save to Portfolio
              </Button>
            </div>
          </header>

          <main className="p-6 md:p-10 max-w-7xl mx-auto space-y-8 w-full">
            {/* 1. Hero / Intro */}
            <section className="text-center space-y-4">
              <Badge variant="secondary" className="bg-indigo-100 text-indigo-700 border-none px-6 py-2 rounded-full font-black uppercase tracking-widest text-xs">
                Level 12 Creative Explorer
              </Badge>
              <h2 className="text-4xl md:text-6xl font-black text-foreground font-headline tracking-tight">
                Create. Imagine. <span className="text-indigo-500 italic">Express your ideas!</span> 🎨
              </h2>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[700px]">
              {/* 2. Floating Toolbar (Left) */}
              <div className="lg:col-span-1 flex lg:flex-col gap-4 bg-white p-4 rounded-[2rem] shadow-xl border-4 border-white/50 h-fit justify-center lg:justify-start">
                <Button 
                  variant={tool === 'pencil' ? 'default' : 'ghost'} 
                  size="icon" 
                  className={`h-12 w-12 rounded-2xl ${tool === 'pencil' ? 'bg-indigo-600' : ''}`}
                  onClick={() => setTool('pencil')}
                >
                  <Pencil className="h-6 w-6" />
                </Button>
                <Button 
                  variant={tool === 'brush' ? 'default' : 'ghost'} 
                  size="icon" 
                  className={`h-12 w-12 rounded-2xl ${tool === 'brush' ? 'bg-indigo-600' : ''}`}
                  onClick={() => setTool('brush')}
                >
                  <Brush className="h-6 w-6" />
                </Button>
                <Button 
                  variant={tool === 'eraser' ? 'default' : 'ghost'} 
                  size="icon" 
                  className={`h-12 w-12 rounded-2xl ${tool === 'eraser' ? 'bg-indigo-600' : ''}`}
                  onClick={() => setTool('eraser')}
                >
                  <Eraser className="h-6 w-6" />
                </Button>
                <div className="h-px bg-muted w-full my-2 hidden lg:block" />
                <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl">
                  <Type className="h-6 w-6" />
                </Button>
                <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl">
                  <Shapes className="h-6 w-6" />
                </Button>
                <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl" onClick={clearCanvas}>
                  <Trash2 className="h-6 w-6 text-red-500" />
                </Button>
              </div>

              {/* 3. Main Canvas Area */}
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
                    <Button size="icon" variant="secondary" className="rounded-xl shadow-lg opacity-80 hover:opacity-100"><Undo2 /></Button>
                    <Button size="icon" variant="secondary" className="rounded-xl shadow-lg opacity-80 hover:opacity-100"><Redo2 /></Button>
                    <Button size="icon" variant="secondary" className="rounded-xl shadow-lg opacity-80 hover:opacity-100"><Maximize2 /></Button>
                  </div>
                </Card>

                {/* Bottom Color/Size Picker */}
                <div className="bg-white p-6 rounded-[2.5rem] shadow-lg flex flex-wrap items-center gap-8 border-4 border-white/50">
                  <div className="flex gap-2">
                    {colors.map((c) => (
                      <button
                        key={c}
                        onClick={() => setColor(c)}
                        className={`h-8 w-8 rounded-full border-2 transition-transform hover:scale-125 ${color === c ? 'border-indigo-600 scale-110' : 'border-transparent'}`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                  <div className="h-10 w-px bg-muted hidden sm:block" />
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-black uppercase text-muted-foreground tracking-widest">Brush Size</span>
                    <div className="flex items-center gap-3">
                      {brushSizes.map((s) => (
                        <button
                          key={s}
                          onClick={() => setSize(s)}
                          className={`rounded-full bg-muted transition-all hover:bg-indigo-100 ${size === s ? 'bg-indigo-200 ring-2 ring-indigo-400' : ''}`}
                          style={{ width: `${10 + s/2}px`, height: `${10 + s/2}px` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. Assets & Challenges Sidebar (Right) */}
              <div className="lg:col-span-3 flex flex-col gap-6 h-full overflow-y-auto pr-2 custom-scrollbar">
                {/* Templates */}
                <Card className="rounded-[2.5rem] border-none shadow-xl bg-white p-6 space-y-4">
                  <h3 className="text-lg font-black flex items-center gap-2">
                    <LayoutTemplate className="h-5 w-5 text-indigo-500" /> Templates
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {templates.map((temp) => (
                      <button 
                        key={temp.id}
                        className="group flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-muted transition-all"
                      >
                        <div className={`h-12 w-12 rounded-xl ${temp.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                          <temp.icon className="h-6 w-6" />
                        </div>
                        <span className="text-[10px] font-black uppercase text-center leading-tight">{temp.title}</span>
                      </button>
                    ))}
                  </div>
                </Card>

                {/* Challenges */}
                <Card className="rounded-[2.5rem] border-none shadow-xl bg-gradient-to-br from-indigo-600 to-indigo-800 text-white p-6 space-y-6">
                  <h3 className="text-lg font-black flex items-center gap-2">
                    <Star className="h-5 w-5 fill-white" /> Learning Challenges
                  </h3>
                  <div className="space-y-4">
                    {challenges.map((ch, i) => (
                      <div key={i} className="bg-white/10 p-4 rounded-2xl border border-white/20 hover:bg-white/20 transition-colors cursor-pointer group">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-2xl">{ch.icon}</span>
                          <Badge className="bg-white text-indigo-700 border-none text-[10px] font-black">{ch.xp} XP</Badge>
                        </div>
                        <h4 className="font-bold text-sm leading-tight group-hover:underline">{ch.title}</h4>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Stickers / Shapes Placeholder */}
                <Card className="rounded-[2.5rem] border-none shadow-xl bg-white p-6 space-y-4">
                  <h3 className="text-lg font-black flex items-center gap-2">
                    <Stamp className="h-5 w-5 text-orange-500" /> Sticker Pack
                  </h3>
                  <div className="grid grid-cols-3 gap-3">
                    {["🚀", "🧬", "🦕", "⚛️", "🌍", "🏆"].map((emoji, i) => (
                      <div key={i} className="h-12 w-12 bg-muted rounded-xl flex items-center justify-center text-2xl hover:scale-110 transition-transform cursor-pointer">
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
