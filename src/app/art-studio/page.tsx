
"use client"

import React, { useState, useRef } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { 
  Download, 
  Save, 
  Undo2, 
  Redo2, 
  Maximize2,
  LayoutTemplate,
  Loader2,
  Palette,
  Layers,
  Image as ImageIcon,
  Stamp,
  Minus,
  Wrench,
  Library,
  Sparkles,
  FileText,
  Presentation,
  FileBarChart,
  Plus,
  Copy,
  Trash2,
  Grid,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Crop,
  Sun,
  Contrast,
  Type,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Table as TableIcon,
  ChevronRight
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { CanvasBoard, type CanvasHandle } from "@/components/art/canvas-board"
import { ToolPanel } from "@/components/art/tool-panel"
import { ColorPalette } from "@/components/art/color-palette"
import { StickerPanel } from "@/components/art/sticker-panel"
import { ArtChallenge } from "@/components/art/art-challenge"
import { useUser, useFirestore } from "@/firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { errorEmitter } from "@/firebase/error-emitter"
import { FirestorePermissionError } from "@/firebase/errors"
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion"
import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const tabs = [
  { id: 'tools', label: 'Tools', icon: Wrench, color: 'text-indigo-600' },
  { id: 'resources', label: 'Resources', icon: Library, color: 'text-blue-600' },
  { id: 'ai', label: 'AI Mentor', icon: Sparkles, color: 'text-purple-600' },
  { id: 'blueprints', label: 'Blueprints', icon: LayoutTemplate, color: 'text-emerald-600' },
  { id: 'stickers', label: 'Stickers', icon: Stamp, color: 'text-orange-600' },
  { id: 'worksheets', label: 'Worksheets', icon: FileBarChart, color: 'text-pink-600' },
  { id: 'image', label: 'Image Editor', icon: ImageIcon, color: 'text-cyan-600' },
  { id: 'presentation', label: 'Presentation', icon: Presentation, color: 'text-rose-600' },
  { id: 'reports', label: 'Reports', icon: FileText, color: 'text-amber-600' },
]

const templates = [
  { id: 'solar', title: 'Solar System', color: 'bg-indigo-500', img: 'https://picsum.photos/seed/art-solar/800/600' },
  { id: 'body', title: 'Human Body', color: 'bg-red-500', img: 'https://picsum.photos/seed/art-body/800/600' },
  { id: 'water', title: 'Water Cycle', color: 'bg-blue-500', img: 'https://picsum.photos/seed/art-water/800/600' },
  { id: 'jungle', title: 'Rainforest', color: 'bg-green-500', img: 'https://picsum.photos/seed/art-jungle/800/600' }
]

export default function CreativeWorkspace() {
  const { user } = useUser()
  const db = useFirestore()
  const { toast } = useToast()
  
  // State for Workspace
  const [activeTab, setActiveTab] = useState('tools')
  const [zoom, setZoom] = useState(100)
  const [showGrid, setShowGrid] = useState(true)
  
  // Canvas State
  const [tool, setTool] = useState<any>('brush')
  const [color, setColor] = useState("#3b82f6")
  const [size, setSize] = useState(5)
  const [sticker, setSticker] = useState("")
  const [isSaving, setIsSaving] = useState(false)
  const canvasRef = useRef<CanvasHandle>(null)

  // Document State
  const [worksheets, setWorksheets] = useState([{ id: 1, title: 'Worksheet 1' }])
  const [slides, setSlides] = useState([{ id: 1, title: 'Slide 1' }])
  const [currentSlide, setCurrentSlide] = useState(0)
  const [reportConfig, setReportConfig] = useState({ fontSize: 16, alignment: 'left', margin: 20 })

  const handleSaveProject = () => {
    if (!user || !db || isSaving) return
    setIsSaving(true)
    const snapshot = canvasRef.current?.getSnapshot()
    if (!snapshot) { setIsSaving(false); return }

    const projectData = {
      userId: user.uid,
      title: `Explorer Project ${new Date().toLocaleDateString()}`,
      imageUrl: snapshot,
      timestamp: serverTimestamp(),
      type: 'creative-workspace'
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

  const addWorksheet = () => {
    setWorksheets([...worksheets, { id: Date.now(), title: `Worksheet ${worksheets.length + 1}` }])
    toast({ title: "Worksheet Added" })
  }

  const addSlide = () => {
    setSlides([...slides, { id: Date.now(), title: `Slide ${slides.length + 1}` }])
    toast({ title: "Slide Added" })
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-slate-50 w-full overflow-hidden">
        <AppSidebar />
        <SidebarInset className="flex flex-col">
          {/* Top Workspace Navigation */}
          <header className="h-24 bg-white border-b shadow-sm z-40 flex flex-col">
            <div className="flex-1 flex items-center justify-between px-6">
              <div className="flex items-center gap-4">
                <SidebarTrigger />
                <h1 className="text-lg font-black text-indigo-950 tracking-tight flex items-center gap-2">
                  <Palette className="h-5 w-5 text-indigo-600" /> Creative Workspace
                </h1>
              </div>

              <nav className="flex items-center gap-1 bg-slate-100 p-1.5 rounded-2xl border">
                {tabs.map((tab) => (
                  <Button
                    key={tab.id}
                    variant={activeTab === tab.id ? "default" : "ghost"}
                    size="sm"
                    className={`rounded-xl px-4 gap-2 transition-all font-bold ${activeTab === tab.id ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:bg-white/50'}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <tab.icon className={`h-4 w-4 ${activeTab === tab.id ? tab.color : ''}`} />
                    <span className="hidden lg:inline text-xs">{tab.label}</span>
                  </Button>
                ))}
              </nav>

              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" className="rounded-xl font-bold gap-2" onClick={() => canvasRef.current?.download()}>
                  <Download className="h-4 w-4" /> Export
                </Button>
                <Button size="sm" className="rounded-xl font-black bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-100 px-6" onClick={handleSaveProject} disabled={isSaving}>
                  {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save
                </Button>
              </div>
            </div>
          </header>

          <main className="flex-1 flex overflow-hidden">
            {/* Contextual Side Panel */}
            <aside className="w-80 border-r bg-white flex flex-col shadow-[10px_0_30px_rgba(0,0,0,0.02)] z-30">
              <div className="p-6 overflow-y-auto scrollbar-hide flex-1 space-y-6">
                <AnimatePresence mode="wait">
                  {activeTab === 'tools' && (
                    <motion.div key="tools" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="space-y-6">
                      <div className="space-y-4">
                        <h3 className="text-sm font-black uppercase tracking-widest text-indigo-900/40">Drawing Tools</h3>
                        <ToolPanel activeTool={tool} onToolChange={setTool} onClear={() => canvasRef.current?.clear()} />
                      </div>
                      <div className="space-y-4">
                        <h3 className="text-sm font-black uppercase tracking-widest text-indigo-900/40">Brushes & Colors</h3>
                        <ColorPalette currentColor={color} currentSize={size} onColorChange={setColor} onSizeChange={setSize} />
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'blueprints' && (
                    <motion.div key="blueprints" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                      <h3 className="text-sm font-black uppercase tracking-widest text-emerald-900/40">Learning Blueprints</h3>
                      <div className="grid grid-cols-1 gap-3">
                        {templates.map((temp) => (
                          <Card key={temp.id} className="p-3 hover:border-emerald-500 cursor-pointer transition-all group overflow-hidden" onClick={() => canvasRef.current?.applyTemplate(temp.img)}>
                            <div className="relative h-24 rounded-xl overflow-hidden mb-2">
                              <img src={temp.img} className="object-cover w-full h-full group-hover:scale-110 transition-transform" alt="" />
                              <div className="absolute inset-0 bg-emerald-900/20" />
                            </div>
                            <span className="font-bold text-sm">{temp.title}</span>
                          </Card>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'stickers' && (
                    <motion.div key="stickers" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                      <h3 className="text-sm font-black uppercase tracking-widest text-orange-900/40">Creative Stickers</h3>
                      <StickerPanel onSelectSticker={(s) => { setSticker(s); setTool('stamp'); }} />
                    </motion.div>
                  )}

                  {activeTab === 'ai' && (
                    <motion.div key="ai" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
                      <ArtChallenge onApplyPalette={(colors) => setColor(colors[0])} />
                    </motion.div>
                  )}

                  {activeTab === 'worksheets' && (
                    <motion.div key="worksheets" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-black uppercase tracking-widest text-pink-900/40">Manage Worksheets</h3>
                        <Button size="icon" variant="ghost" onClick={addWorksheet}><Plus className="h-4 w-4" /></Button>
                      </div>
                      <div className="space-y-2">
                        {worksheets.map((ws, i) => (
                          <div key={ws.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border group hover:border-pink-200">
                            <span className="text-sm font-bold text-slate-700">{ws.title}</span>
                            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <Button size="icon" variant="ghost" className="h-7 w-7"><Copy className="h-3 w-3" /></Button>
                              <Button size="icon" variant="ghost" className="h-7 w-7 text-red-500" onClick={() => setWorksheets(worksheets.filter(w => w.id !== ws.id))}><Trash2 className="h-3 w-3" /></Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'image' && (
                    <motion.div key="image" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                      <h3 className="text-sm font-black uppercase tracking-widest text-cyan-900/40">Image Enhancements</h3>
                      <div className="grid grid-cols-2 gap-2">
                        <Button variant="outline" className="rounded-xl h-16 flex-col gap-1 text-[10px] font-black"><Crop className="h-4 w-4" /> Crop</Button>
                        <Button variant="outline" className="rounded-xl h-16 flex-col gap-1 text-[10px] font-black"><RotateCw className="h-4 w-4" /> Rotate</Button>
                      </div>
                      <div className="space-y-4 bg-slate-50 p-4 rounded-2xl">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black flex items-center justify-between uppercase tracking-widest"><span>Brightness</span> <Sun className="h-3 w-3" /></label>
                          <Slider defaultValue={[50]} max={100} step={1} />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black flex items-center justify-between uppercase tracking-widest"><span>Contrast</span> <Contrast className="h-3 w-3" /></label>
                          <Slider defaultValue={[50]} max={100} step={1} />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'presentation' && (
                    <motion.div key="presentation" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-black uppercase tracking-widest text-rose-900/40">Slide Deck</h3>
                        <Button size="sm" variant="outline" className="rounded-xl" onClick={addSlide}><Plus className="h-3 w-3 mr-1" /> New Slide</Button>
                      </div>
                      <div className="space-y-3">
                        {slides.map((slide, idx) => (
                          <div 
                            key={slide.id} 
                            onClick={() => setCurrentSlide(idx)}
                            className={`p-3 rounded-xl border-2 transition-all cursor-pointer flex gap-3 ${currentSlide === idx ? 'border-rose-500 bg-rose-50 shadow-md' : 'border-slate-100 bg-white hover:border-rose-200'}`}
                          >
                            <div className="h-12 w-20 rounded bg-slate-200 shrink-0 flex items-center justify-center text-[10px] font-black text-slate-400">#{idx+1}</div>
                            <div className="flex flex-col justify-center">
                              <span className="text-xs font-bold">{slide.title}</span>
                              <span className="text-[10px] text-slate-400">Blank Layout</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'reports' && (
                    <motion.div key="reports" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                      <h3 className="text-sm font-black uppercase tracking-widest text-amber-900/40">Report Formatting</h3>
                      <div className="space-y-4">
                        <div className="flex gap-1">
                          <Button variant="outline" size="icon" className="h-10 w-10"><AlignLeft className="h-4 w-4" /></Button>
                          <Button variant="outline" size="icon" className="h-10 w-10"><AlignCenter className="h-4 w-4" /></Button>
                          <Button variant="outline" size="icon" className="h-10 w-10"><AlignRight className="h-4 w-4" /></Button>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase tracking-widest">Font Size ({reportConfig.fontSize}px)</label>
                          <Slider value={[reportConfig.fontSize]} min={8} max={72} step={1} onValueChange={([v]) => setReportConfig({...reportConfig, fontSize: v})} />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <Button variant="outline" className="rounded-xl gap-2 font-bold text-xs"><TableIcon className="h-4 w-4" /> Table</Button>
                          <Button variant="outline" className="rounded-xl gap-2 font-bold text-xs"><ImageIcon className="h-4 w-4" /> Image</Button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </aside>

            {/* Main Canvas Area */}
            <div className="flex-1 bg-slate-100 relative flex flex-col items-center p-8 overflow-hidden">
              {/* Canvas Controls Header */}
              <div className="w-full max-w-5xl flex items-center justify-between mb-6 px-4">
                <div className="flex items-center gap-2 bg-white/80 backdrop-blur shadow-sm rounded-2xl p-1 border">
                  <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl" onClick={() => setZoom(Math.max(25, zoom - 10))}><ZoomOut className="h-4 w-4" /></Button>
                  <span className="text-[10px] font-black w-12 text-center">{zoom}%</span>
                  <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl" onClick={() => setZoom(Math.min(200, zoom + 10))}><ZoomIn className="h-4 w-4" /></Button>
                </div>

                <div className="flex items-center gap-2 bg-white/80 backdrop-blur shadow-sm rounded-2xl p-1 border">
                  <Button variant={showGrid ? "secondary" : "ghost"} size="icon" className="h-10 w-10 rounded-xl" onClick={() => setShowGrid(!showGrid)}><Grid className="h-4 w-4" /></Button>
                  <div className="w-px h-6 bg-slate-200 mx-1" />
                  <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl" onClick={() => canvasRef.current?.clear()}><Trash2 className="h-4 w-4 text-red-500" /></Button>
                </div>
              </div>

              {/* Workspace Container */}
              <div className="relative flex-1 w-full max-w-5xl flex items-center justify-center">
                <motion.div 
                  style={{ scale: zoom / 100 }}
                  className="w-full aspect-[4/3] relative bg-white rounded-[2rem] shadow-2xl border-[12px] border-white overflow-hidden group"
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

                  {/* Mode-specific Overlays */}
                  {activeTab === 'reports' && (
                    <div className="absolute top-12 left-12 right-12 bottom-12 pointer-events-none border border-slate-100 flex flex-col p-8 bg-white/50 backdrop-blur-[1px]">
                      <div className="h-8 w-1/3 bg-slate-100 rounded mb-4" />
                      <div className="h-4 w-full bg-slate-50 rounded mb-2" />
                      <div className="h-4 w-full bg-slate-50 rounded mb-2" />
                      <div className="h-4 w-2/3 bg-slate-50 rounded mb-2" />
                    </div>
                  )}
                </motion.div>

                {/* Floating HUD for quick actions */}
                <div className="absolute bottom-8 right-8 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="icon" variant="secondary" className="rounded-2xl shadow-xl h-12 w-12 border-2 border-white"><Undo2 className="h-5 w-5" /></Button>
                  <Button size="icon" variant="secondary" className="rounded-2xl shadow-xl h-12 w-12 border-2 border-white"><Redo2 className="h-5 w-5" /></Button>
                </div>
              </div>

              {/* Footer Indicator */}
              <div className="mt-6 flex items-center gap-4 text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em]">
                {activeTab === 'presentation' ? (
                  <span>Slide {currentSlide + 1} of {slides.length}</span>
                ) : activeTab === 'worksheets' ? (
                  <span>Page 1 of {worksheets.length}</span>
                ) : (
                  <span>Untitled Explorer Project</span>
                )}
              </div>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
