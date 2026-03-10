
"use client"

import React, { useState, useRef, useEffect } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Download, 
  Save, 
  Undo2, 
  Redo2, 
  Loader2,
  Palette,
  Image as ImageIcon,
  Library,
  Sparkles,
  Grid,
  ZoomIn,
  ZoomOut,
  Trash2,
  LayoutTemplate,
  Stamp as StampIcon,
  ChevronRight,
  Sun,
  Contrast,
  FileText,
  Layout,
  Presentation,
  CheckCircle2,
  Settings2,
  Plus,
  Trash,
  ChevronUp,
  ChevronDown,
  Pencil,
  Brush,
  Eraser,
  Square,
  Circle,
  Star,
  Triangle,
  Type,
  Paintbrush,
  Minus
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { CanvasBoard, type CanvasHandle } from "@/components/art/canvas-board"
import { ColorPalette } from "@/components/art/color-palette"
import { StickerPanel } from "@/components/art/sticker-panel"
import { ArtChallenge } from "@/components/art/art-challenge"
import { useUser, useFirestore } from "@/firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { errorEmitter } from "@/firebase/error-emitter"
import { FirestorePermissionError } from "@/firebase/errors"
import { motion, AnimatePresence } from "framer-motion"
import { Slider } from "@/components/ui/slider"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

const templates = [
  { id: 'solar', title: 'Solar System', color: 'bg-indigo-500', img: 'https://picsum.photos/seed/art-solar/800/600' },
  { id: 'body', title: 'Human Body', color: 'bg-red-500', img: 'https://picsum.photos/seed/art-body/800/600' },
  { id: 'water', title: 'Water Cycle', color: 'bg-blue-500', img: 'https://picsum.photos/seed/art-water/800/600' },
  { id: 'jungle', title: 'Rainforest', color: 'bg-green-500', img: 'https://picsum.photos/seed/art-jungle/800/600' }
]

const CREATIVE_TOOLS = [
  { id: 'pencil', icon: Pencil, label: 'Pencil' },
  { id: 'brush', icon: Brush, label: 'Brush' },
  { id: 'eraser', icon: Eraser, label: 'Eraser' },
  { id: 'line', icon: Minus, label: 'Line' },
  { id: 'rect', icon: Square, label: 'Rectangle' },
  { id: 'circle', icon: Circle, label: 'Circle' },
  { id: 'star', icon: Star, label: 'Star' },
  { id: 'triangle', icon: Triangle, label: 'Triangle' },
  { id: 'fill', icon: Paintbrush, label: 'Fill' },
  { id: 'text', icon: Type, label: 'Text' },
]

export default function CreativeWorkspace() {
  const { user } = useUser()
  const db = useFirestore()
  const { toast } = useToast()
  
  // Workspace State
  const [activeMode, setActiveMode] = useState('art') // art, presentation, worksheet, report, image
  const [zoom, setZoom] = useState(100)
  const [showGrid, setShowGrid] = useState(true)
  
  // Canvas State
  const [tool, setTool] = useState<any>('brush')
  const [color, setColor] = useState("#3b82f6")
  const [size, setSize] = useState(5)
  const [sticker, setSticker] = useState("")
  const [isSaving, setIsSaving] = useState(false)
  const canvasRef = useRef<CanvasHandle>(null)

  // Presentation State
  const [slides, setSlides] = useState([{ id: '1', dataUrl: null }])
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)

  const handleAddSlide = () => {
    const newSlide = { id: Math.random().toString(), dataUrl: null }
    setSlides([...slides, newSlide])
    setCurrentSlideIndex(slides.length)
  }

  const handleDeleteSlide = (idx: number) => {
    if (slides.length <= 1) return
    const newSlides = slides.filter((_, i) => i !== idx)
    setSlides(newSlides)
    setCurrentSlideIndex(Math.max(0, currentSlideIndex - 1))
  }

  const handleMoveSlide = (idx: number, dir: 'up' | 'down') => {
    const newSlides = [...slides]
    const targetIdx = dir === 'up' ? idx - 1 : idx + 1
    if (targetIdx < 0 || targetIdx >= slides.length) return
    const temp = newSlides[idx]
    newSlides[idx] = newSlides[targetIdx]
    newSlides[targetIdx] = temp
    setSlides(newSlides)
    setCurrentSlideIndex(targetIdx)
  }

  const handleSaveProject = () => {
    if (!user || !db || isSaving) return
    setIsSaving(true)
    const snapshot = canvasRef.current?.getSnapshot()
    if (!snapshot) { setIsSaving(false); return }

    const projectData = {
      userId: user.uid,
      title: `Project ${new Date().toLocaleDateString()}`,
      imageUrl: snapshot,
      timestamp: serverTimestamp(),
      type: activeMode
    }

    const projectsRef = collection(db, "user_artworks")
    addDoc(projectsRef, projectData)
      .then(() => {
        toast({ title: "Project Saved!", description: "Added to your Explorer Portfolio. +50 XP!" })
      })
      .catch(async (error) => {
        const permissionError = new FirestorePermissionError({
          path: projectsRef.path,
          operation: 'create',
          requestResourceData: projectData,
        });
        errorEmitter.emit('permission-error', permissionError);
      })
      .finally(() => setIsSaving(false))
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-slate-50 w-full overflow-x-hidden">
        <AppSidebar />
        <SidebarInset className="flex flex-col">
          
          {/* 1. Top Navigation Bar */}
          <header className="h-16 bg-white border-b shadow-sm z-50 flex items-center justify-between px-6 sticky top-0">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <div className="h-8 w-px bg-slate-200 mx-2" />
              <h1 className="font-black text-indigo-600 tracking-tight flex items-center gap-2">
                <Palette className="h-5 w-5" /> Digital Creative Lab
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl mr-4">
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg"><Undo2 className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg"><Redo2 className="h-4 w-4" /></Button>
              </div>
              <Button variant="outline" size="sm" className="rounded-xl font-bold gap-2 px-4 h-9" onClick={() => canvasRef.current?.download()}>
                <Download className="h-4 w-4" /> Export
              </Button>
              <Button size="sm" className="rounded-xl font-black bg-indigo-600 hover:bg-indigo-700 shadow-sm px-6 h-9" onClick={handleSaveProject} disabled={isSaving}>
                {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save Work
              </Button>
            </div>
          </header>

          {/* 2. Horizontal Creative Toolbar */}
          <div className="bg-white border-b shadow-sm sticky top-16 z-40 px-6 py-2 overflow-x-auto scrollbar-hide">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
              {/* Tool Selector Group */}
              <div className="flex items-center gap-1">
                {CREATIVE_TOOLS.map((t) => (
                  <Button
                    key={t.id}
                    variant={tool === t.id ? "secondary" : "ghost"}
                    size="icon"
                    className={cn(
                      "h-10 w-10 rounded-xl transition-all",
                      tool === t.id ? "bg-indigo-50 text-indigo-600 ring-2 ring-indigo-100" : "text-slate-500"
                    )}
                    onClick={() => setTool(t.id)}
                    title={t.label}
                  >
                    <t.icon className="h-5 w-5" />
                  </Button>
                ))}
                
                {/* Color Trigger Popover */}
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl group">
                      <div className="h-6 w-6 rounded-full border-2 border-white shadow-sm transition-transform group-hover:scale-110" style={{ backgroundColor: color }} />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80 p-4 rounded-3xl border-none shadow-2xl bg-white/90 backdrop-blur-xl">
                    <div className="space-y-4">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Color & Weight</h4>
                      <ColorPalette currentColor={color} currentSize={size} onColorChange={setColor} onSizeChange={setSize} />
                    </div>
                  </PopoverContent>
                </Popover>
              </div>

              <div className="h-8 w-px bg-slate-200" />

              {/* Mode Selector Group */}
              <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-xl">
                {[
                  { id: 'art', label: 'Art', icon: Palette },
                  { id: 'presentation', label: 'Presentation', icon: Presentation },
                  { id: 'worksheet', label: 'Worksheet', icon: Layout },
                  { id: 'report', label: 'Report', icon: FileText },
                  { id: 'image', label: 'Image Editor', icon: ImageIcon },
                ].map((mode) => (
                  <Button
                    key={mode.id}
                    variant={activeMode === mode.id ? "secondary" : "ghost"}
                    size="sm"
                    className={cn(
                      "rounded-lg px-4 h-9 font-bold text-xs gap-2 transition-all",
                      activeMode === mode.id ? "bg-white shadow-sm text-indigo-600" : "text-slate-500"
                    )}
                    onClick={() => setActiveMode(mode.id)}
                  >
                    <mode.icon className="h-4 w-4" />
                    <span className="hidden lg:inline">{mode.label}</span>
                  </Button>
                ))}
              </div>

              <div className="h-8 w-px bg-slate-200" />

              {/* Utility Group */}
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl" onClick={() => setZoom(Math.max(25, zoom - 10))}><ZoomOut className="h-4 w-4" /></Button>
                <span className="text-[10px] font-black w-10 text-center text-slate-400">{zoom}%</span>
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl" onClick={() => setZoom(Math.min(200, zoom + 10))}><ZoomIn className="h-4 w-4" /></Button>
                <div className="w-px h-4 bg-slate-200 mx-1" />
                <Button variant={showGrid ? "secondary" : "ghost"} size="icon" className="h-9 w-9 rounded-xl" onClick={() => setShowGrid(!showGrid)}><Grid className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl text-red-400" onClick={() => canvasRef.current?.clear()}><Trash2 className="h-4 w-4" /></Button>
              </div>
            </div>
          </div>

          <main className="flex-1 flex flex-col bg-slate-100 overflow-y-auto">
            {/* 3. Canvas Workspace Container */}
            <div className={cn(
              "flex flex-1 min-h-[600px] relative",
              activeMode === 'presentation' ? "flex-row" : "flex-col items-center"
            )}>
              
              {/* Slide List Sidebar (Presentation Mode Only) */}
              {activeMode === 'presentation' && (
                <aside className="w-64 border-r bg-white flex flex-col shadow-sm z-10">
                  <div className="p-4 border-b bg-slate-50/50 flex items-center justify-between">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Slides</h3>
                    <Button variant="ghost" size="icon" className="h-6 w-6 rounded-md bg-indigo-50 text-indigo-600" onClick={handleAddSlide}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <ScrollArea className="flex-1 p-4">
                    <div className="space-y-4">
                      {slides.map((slide, idx) => (
                        <div key={slide.id} className="space-y-2 group">
                          <div 
                            className={cn(
                              "relative aspect-video rounded-xl border-4 overflow-hidden cursor-pointer transition-all bg-white shadow-sm",
                              currentSlideIndex === idx ? "border-indigo-500 ring-4 ring-indigo-50 shadow-md" : "border-slate-200 hover:border-slate-300"
                            )}
                            onClick={() => setCurrentSlideIndex(idx)}
                          >
                            <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-slate-300 uppercase">
                              Slide {idx + 1}
                            </div>
                            {/* Placeholder for preview image if we had real state management for previews */}
                          </div>
                          <div className="flex items-center justify-between px-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-[10px] font-black text-slate-400 uppercase">Slide {idx + 1}</span>
                            <div className="flex items-center gap-1">
                              <Button variant="ghost" size="icon" className="h-5 w-5 text-slate-400 hover:text-indigo-600" onClick={() => handleMoveSlide(idx, 'up')} disabled={idx === 0}><ChevronUp className="h-3 w-3" /></Button>
                              <Button variant="ghost" size="icon" className="h-5 w-5 text-slate-400 hover:text-indigo-600" onClick={() => handleMoveSlide(idx, 'down')} disabled={idx === slides.length - 1}><ChevronDown className="h-3 w-3" /></Button>
                              <Button variant="ghost" size="icon" className="h-5 w-5 text-slate-400 hover:text-red-500" onClick={() => handleDeleteSlide(idx)}><Trash className="h-3 w-3" /></Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </aside>
              )}

              {/* Dominant Centered Canvas */}
              <div className="flex-1 flex flex-col items-center justify-center p-12 overflow-hidden">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: zoom / 100 }}
                  className="w-full max-w-4xl aspect-[4/3] relative bg-white rounded-3xl shadow-2xl border-[16px] border-white overflow-hidden ring-1 ring-slate-200"
                >
                  {showGrid && (
                    <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
                  )}
                  
                  <CanvasBoard 
                    ref={canvasRef}
                    tool={tool}
                    color={color}
                    size={size}
                    stampEmoji={sticker}
                    onSaveHistory={() => {}}
                  />
                </motion.div>
              </div>
            </div>

            {/* 4. Resource Cards Grid Section */}
            <section className="bg-white border-t p-12">
              <div className="max-w-7xl mx-auto space-y-12">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">Creative Resources</h2>
                    <p className="text-slate-500 font-medium italic">Everything you need to complete your mission.</p>
                  </div>
                  <Badge variant="outline" className="h-10 px-6 rounded-full font-black text-indigo-600 bg-indigo-50 border-indigo-100 flex items-center gap-2">
                    <Sparkles className="h-4 w-4" /> Sparking Creativity
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {/* AI Mentor Card */}
                  <Card className="rounded-[2.5rem] border-none shadow-xl bg-slate-50 overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
                    <CardHeader className="bg-indigo-600 text-white p-6">
                      <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                        <Sparkles className="h-4 w-4" /> AI Art Mentor
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <ArtChallenge onApplyPalette={(colors) => setColor(colors[0])} />
                    </CardContent>
                  </Card>

                  {/* Blueprints Card */}
                  <Card className="rounded-[2.5rem] border-none shadow-xl bg-slate-50 overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
                    <CardHeader className="bg-emerald-600 text-white p-6">
                      <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                        <LayoutTemplate className="h-4 w-4" /> Blueprints
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="grid grid-cols-1 gap-3">
                        {templates.map((temp) => (
                          <div key={temp.id} className="relative h-20 rounded-2xl overflow-hidden group/item cursor-pointer shadow-sm hover:shadow-md transition-all" onClick={() => canvasRef.current?.applyTemplate(temp.img)}>
                            <img src={temp.img} className="object-cover w-full h-full group-hover/item:scale-110 transition-transform duration-500" alt="" />
                            <div className="absolute inset-0 bg-emerald-900/40 group-hover/item:bg-emerald-900/20 transition-colors" />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="text-xs font-black text-white uppercase tracking-widest">{temp.title}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Stickers Card */}
                  <Card className="rounded-[2.5rem] border-none shadow-xl bg-slate-50 overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
                    <CardHeader className="bg-orange-600 text-white p-6">
                      <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                        <StampIcon className="h-4 w-4" /> Stickers
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <StickerPanel onSelectSticker={(s) => { setSticker(s); setTool('stamp'); }} />
                    </CardContent>
                  </Card>

                  {/* Resource Upload Card */}
                  <Card className="rounded-[2.5rem] border-none shadow-xl bg-slate-50 overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
                    <CardHeader className="bg-cyan-600 text-white p-6">
                      <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                        <Library className="h-4 w-4" /> Library
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                      <div className="grid grid-cols-2 gap-2">
                        <Button variant="outline" className="rounded-2xl h-16 flex-col gap-1 text-[9px] font-black bg-white border-2 border-slate-100 hover:border-cyan-500 hover:text-cyan-600 transition-all"><ImageIcon className="h-4 w-4 text-cyan-600" /> Image</Button>
                        <Button variant="outline" className="rounded-2xl h-16 flex-col gap-1 text-[9px] font-black bg-white border-2 border-slate-100 hover:border-rose-500 hover:text-rose-600 transition-all"><FileText className="h-4 w-4 text-rose-600" /> Report</Button>
                      </div>
                      <div className="space-y-4 bg-white p-4 rounded-2xl border border-slate-100">
                        <div className="space-y-3">
                          <label className="text-[9px] font-black flex items-center justify-between uppercase tracking-widest text-slate-400"><span>Brightness</span> <Sun className="h-3 w-3" /></label>
                          <Slider defaultValue={[50]} max={100} step={1} className="[&_[role=slider]]:h-4 [&_[role=slider]]:w-4" />
                        </div>
                        <div className="space-y-3">
                          <label className="text-[9px] font-black flex items-center justify-between uppercase tracking-widest text-slate-400"><span>Contrast</span> <Contrast className="h-3 w-3" /></label>
                          <Slider defaultValue={[50]} max={100} step={1} className="[&_[role=slider]]:h-4 [&_[role=slider]]:w-4" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </section>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
