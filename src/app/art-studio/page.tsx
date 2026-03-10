
"use client"

import React, { useState, useRef } from "react"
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
  Sun,
  Contrast,
  FileText,
  Layout,
  Presentation,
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
  Minus,
  Lightbulb,
  MousePointer2,
  ArrowRight,
  Diamond,
  Spline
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
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const CREATIVE_TOOLS = [
  { id: 'select', icon: MousePointer2, label: 'Select' },
  { id: 'rect', icon: Square, label: 'Rectangle' },
  { id: 'circle', icon: Circle, label: 'Circle' },
  { id: 'triangle', icon: Triangle, label: 'Triangle' },
  { id: 'diamond', icon: Diamond, label: 'Diamond' },
  { id: 'star', icon: Star, label: 'Star' },
  { id: 'line', icon: Minus, label: 'Line' },
  { id: 'arrow', icon: ArrowRight, label: 'Arrow' },
  { id: 'text', icon: Type, label: 'Text' },
]

export default function CreativeWorkspace() {
  const { user } = useUser()
  const db = useFirestore()
  const { toast } = useToast()
  
  const [activeMode, setActiveMode] = useState('art')
  const [zoom, setZoom] = useState(100)
  const [showGrid, setShowGrid] = useState(true)
  
  const [tool, setTool] = useState<string>('select')
  const [color, setColor] = useState("#3b82f6")
  const [size, setSize] = useState(5)
  const [isSaving, setIsSaving] = useState(false)
  const canvasRef = useRef<CanvasHandle>(null)

  const [slides, setSlides] = useState([{ id: '1' }])
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)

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
      <div className="flex min-h-screen w-full bg-slate-50">
        <AppSidebar />
        <SidebarInset className="flex flex-col min-h-screen">
          
          {/* Main Top Header */}
          <header className="h-16 bg-white border-b shadow-sm z-50 flex items-center justify-between px-6 sticky top-0 shrink-0">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <div className="h-8 w-px bg-slate-200 mx-2" />
              <h1 className="font-black text-indigo-600 tracking-tight flex items-center gap-2">
                <Palette className="h-5 w-5" /> Creative Workspace
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl mr-4">
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg" onClick={() => canvasRef.current?.undo()}><Undo2 className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg" onClick={() => canvasRef.current?.redo()}><Redo2 className="h-4 w-4" /></Button>
              </div>
              <Button variant="outline" size="sm" className="rounded-xl font-bold gap-2 px-4 h-9" onClick={() => canvasRef.current?.download()}>
                <Download className="h-4 w-4" /> Export
              </Button>
              <Button size="sm" className="rounded-xl font-black bg-indigo-600 hover:bg-indigo-700 shadow-sm px-6 h-9" onClick={handleSaveProject} disabled={isSaving}>
                {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save Work
              </Button>
            </div>
          </header>

          {/* Sub-Header / Horizontal Creative Toolbar */}
          <div className="bg-white border-b shadow-sm sticky top-16 z-40 px-6 py-2 shrink-0">
            <div className="max-w-[1800px] mx-auto flex items-center justify-between gap-8">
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
                
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl group ml-2">
                      <div className="h-6 w-6 rounded-full border-2 border-white shadow-sm transition-transform group-hover:scale-110" style={{ backgroundColor: color }} />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80 p-4 rounded-3xl border-none shadow-2xl bg-white/90 backdrop-blur-xl" side="bottom" align="center" sideOffset={10}>
                    <div className="space-y-4">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Styles & Colors</h4>
                      <ColorPalette currentColor={color} currentSize={size} onColorChange={setColor} onSizeChange={setSize} />
                    </div>
                  </PopoverContent>
                </Popover>
              </div>

              <div className="h-8 w-px bg-slate-200" />

              <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-xl">
                {[
                  { id: 'art', label: 'Art Studio', icon: Palette },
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
                    <span className="hidden xl:inline">{mode.label}</span>
                  </Button>
                ))}
              </div>

              <div className="h-8 w-px bg-slate-200" />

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

          {/* Main Three-Column Workspace Area */}
          <main className="flex-1 w-full max-w-[1800px] mx-auto p-6 grid grid-cols-1 lg:grid-cols-[300px_1fr_320px] gap-6 overflow-y-auto">
            
            {/* Left Column: Creative Ideas & Navigation */}
            <aside className="space-y-6">
              <Card className="rounded-[2.5rem] border-none shadow-lg bg-white overflow-hidden group hover:shadow-xl transition-shadow">
                <CardHeader className="bg-rose-500 text-white p-5">
                  <CardTitle className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
                    <Lightbulb className="h-4 w-4" /> Creator Spark
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-5 space-y-4">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 italic text-sm text-slate-600 leading-relaxed">
                    "Use the Connector Tool to link two ideas. Today, try mapping the relationship between plants and sunlight!"
                  </div>
                  <Button variant="outline" className="w-full justify-start rounded-xl font-bold h-10 gap-2 text-xs border-rose-100 text-rose-600 hover:bg-rose-50">
                    <Sparkles className="h-3 w-3" /> New Inspiration
                  </Button>
                </CardContent>
              </Card>

              <AnimatePresence mode="wait">
                {activeMode === 'presentation' && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <Card className="rounded-[2.5rem] border-none shadow-lg bg-white overflow-hidden">
                      <CardHeader className="p-4 border-b bg-slate-50/50 flex flex-row items-center justify-between space-y-0">
                        <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Slide Navigator</h3>
                        <Button variant="ghost" size="icon" className="h-6 w-6 rounded-md bg-indigo-50 text-indigo-600" onClick={() => setSlides([...slides, { id: Date.now().toString() }])}>
                          <Plus className="h-4 w-4" />
                        </Button>
                      </CardHeader>
                      <CardContent className="p-4 max-h-[500px] overflow-y-auto">
                        <div className="space-y-4">
                          {slides.map((slide, idx) => (
                            <div 
                              key={slide.id} 
                              className={cn(
                                "aspect-video rounded-xl border-4 cursor-pointer relative group overflow-hidden transition-all", 
                                currentSlideIndex === idx ? "border-indigo-500 ring-4 ring-indigo-50" : "border-slate-100 hover:border-slate-200"
                              )} 
                              onClick={() => setCurrentSlideIndex(idx)}
                            >
                              <div className="h-full w-full bg-slate-50 flex items-center justify-center text-[10px] font-black text-slate-300 uppercase tracking-widest">
                                Slide {idx + 1}
                              </div>
                              <button 
                                className="absolute top-1 right-1 h-5 w-5 bg-red-500 text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSlides(slides.filter(s => s.id !== slide.id));
                                }}
                              >
                                <Trash className="h-3 w-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>
            </aside>

            {/* Center Column: Dominant Canvas Workspace */}
            <section className="flex flex-col items-center">
              <div className="w-full relative group">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0, scale: zoom / 100 }}
                  className="w-full aspect-[4/3] relative bg-white rounded-[3rem] shadow-2xl border-[12px] border-white overflow-hidden ring-1 ring-slate-200"
                >
                  {showGrid && (
                    <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
                  )}
                  
                  <CanvasBoard 
                    ref={canvasRef}
                    tool={tool}
                    color={color}
                    size={size}
                    onSaveHistory={() => {}}
                  />
                </motion.div>
                
                {/* Visual Feedback Hint */}
                <div className="mt-6 flex items-center justify-center gap-4 text-slate-400 font-bold italic text-sm bg-white/50 py-3 rounded-2xl border border-dashed border-slate-200 backdrop-blur-sm">
                  <MousePointer2 className="h-4 w-4" /> {tool === 'select' ? 'Click objects to move and resize.' : `Ready to create using the ${tool} tool.`}
                </div>
              </div>
            </section>

            {/* Right Column: Stacked Resource Panel */}
            <aside className="space-y-6 pb-10">
              <Accordion type="multiple" defaultValue={['ai-mentor', 'blueprints', 'stickers']} className="space-y-4">
                
                {/* AI Art Mentor Card */}
                <AccordionItem value="ai-mentor" className="border-none">
                  <Card className="rounded-[2rem] border-none shadow-lg bg-white overflow-hidden group">
                    <AccordionTrigger className="hover:no-underline p-0">
                      <div className="w-full flex items-center gap-3 p-5">
                        <div className="h-8 w-8 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                          <Sparkles className="h-4 w-4" />
                        </div>
                        <span className="text-sm font-black uppercase tracking-widest text-indigo-950">AI Art Mentor</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="p-0">
                      <div className="p-5 pt-0">
                        <ArtChallenge onApplyPalette={(colors) => setColor(colors[0])} />
                      </div>
                    </AccordionContent>
                  </Card>
                </AccordionItem>

                {/* Blueprints / Learning Templates */}
                <AccordionItem value="blueprints" className="border-none">
                  <Card className="rounded-[2rem] border-none shadow-lg bg-white overflow-hidden group">
                    <AccordionTrigger className="hover:no-underline p-0">
                      <div className="w-full flex items-center gap-3 p-5">
                        <div className="h-8 w-8 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
                          <LayoutTemplate className="h-4 w-4" />
                        </div>
                        <span className="text-sm font-black uppercase tracking-widest text-emerald-950">Blueprints</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="p-0">
                      <div className="p-5 pt-0 space-y-3">
                        {['Solar System', 'Human Cell', 'Water Cycle', 'Rainforest'].map(t => (
                          <Button key={t} variant="outline" className="w-full justify-start rounded-xl font-bold h-12 gap-3 border-emerald-50 hover:bg-emerald-50 transition-all">
                            <ImageIcon className="h-4 w-4 text-emerald-400" /> {t}
                          </Button>
                        ))}
                      </div>
                    </AccordionContent>
                  </Card>
                </AccordionItem>

                {/* Stickers Gallery */}
                <AccordionItem value="stickers" className="border-none">
                  <Card className="rounded-[2rem] border-none shadow-lg bg-white overflow-hidden group">
                    <AccordionTrigger className="hover:no-underline p-0">
                      <div className="w-full flex items-center gap-3 p-5">
                        <div className="h-8 w-8 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 group-hover:scale-110 transition-transform">
                          <StampIcon className="h-4 w-4" />
                        </div>
                        <span className="text-sm font-black uppercase tracking-widest text-orange-950">Sticker Lab</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="p-0">
                      <div className="p-5 pt-0">
                        <StickerPanel onSelectSticker={(s) => console.log("Selected sticker:", s)} />
                      </div>
                    </AccordionContent>
                  </Card>
                </AccordionItem>

                {/* Uploaded Resources */}
                <AccordionItem value="resources" className="border-none">
                  <Card className="rounded-[2rem] border-none shadow-lg bg-white overflow-hidden group">
                    <AccordionTrigger className="hover:no-underline p-0">
                      <div className="w-full flex items-center gap-3 p-5">
                        <div className="h-8 w-8 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                          <Library className="h-4 w-4" />
                        </div>
                        <span className="text-sm font-black uppercase tracking-widest text-blue-950">Asset Library</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="p-0">
                      <div className="p-10 flex flex-col items-center justify-center text-center space-y-4 border-2 border-dashed border-slate-100 rounded-[1.5rem] m-5">
                        <div className="h-12 w-12 bg-slate-50 rounded-full flex items-center justify-center">
                          <Plus className="h-6 w-6 text-slate-300" />
                        </div>
                        <p className="text-xs font-bold text-slate-400">Drag & drop images here or click to upload</p>
                      </div>
                    </AccordionContent>
                  </Card>
                </AccordionItem>

              </Accordion>
            </aside>

          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
