"use client"

import React, { useState, useRef } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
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
  Settings2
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
import { motion, AnimatePresence } from "framer-motion"
import { Slider } from "@/components/ui/slider"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { cn } from "@/lib/utils"

const templates = [
  { id: 'solar', title: 'Solar System', color: 'bg-indigo-500', img: 'https://picsum.photos/seed/art-solar/800/600' },
  { id: 'body', title: 'Human Body', color: 'bg-red-500', img: 'https://picsum.photos/seed/art-body/800/600' },
  { id: 'water', title: 'Water Cycle', color: 'bg-blue-500', img: 'https://picsum.photos/seed/art-water/800/600' },
  { id: 'jungle', title: 'Rainforest', color: 'bg-green-500', img: 'https://picsum.photos/seed/art-jungle/800/600' }
]

const WORKSPACE_MODES = [
  { id: 'art', label: 'Art', icon: Palette },
  { id: 'worksheet', label: 'Worksheet', icon: Layout },
  { id: 'presentation', label: 'Presentation', icon: Presentation },
  { id: 'report', label: 'Report', icon: FileText },
  { id: 'image', label: 'Image Editor', icon: ImageIcon },
]

export default function CreativeWorkspace() {
  const { user } = useUser()
  const db = useFirestore()
  const { toast } = useToast()
  
  // Workspace State
  const [activeMode, setActiveMode] = useState('art')
  const [zoom, setZoom] = useState(100)
  const [showGrid, setShowGrid] = useState(true)
  
  // Canvas State
  const [tool, setTool] = useState<any>('brush')
  const [color, setColor] = useState("#3b82f6")
  const [size, setSize] = useState(5)
  const [sticker, setSticker] = useState("")
  const [isSaving, setIsSaving] = useState(false)
  const canvasRef = useRef<CanvasHandle>(null)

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
      <div className="flex min-h-screen bg-slate-50 w-full overflow-hidden">
        <AppSidebar />
        <SidebarInset className="flex flex-col">
          {/* 1. Top Navigation Bar */}
          <header className="h-16 bg-white border-b shadow-sm z-40 flex items-center justify-between px-6">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <div className="h-8 w-px bg-slate-200 mx-2" />
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                {WORKSPACE_MODES.map((mode) => (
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

          <main className="flex-1 flex overflow-hidden">
            {/* 3. Left Tools Panel (72px) */}
            <ToolPanel activeTool={tool} onToolChange={setTool} onClear={() => canvasRef.current?.clear()} />

            {/* 4. Center Canvas Workspace */}
            <div className="flex-1 bg-slate-100 relative flex flex-col items-center overflow-hidden">
              {/* Canvas Header Controls */}
              <div className="w-full flex items-center justify-between p-4 z-10">
                <div className="flex items-center gap-2 bg-white/90 backdrop-blur shadow-sm rounded-xl p-1 border">
                  <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg" onClick={() => setZoom(Math.max(25, zoom - 10))}><ZoomOut className="h-4 w-4" /></Button>
                  <span className="text-[10px] font-black w-10 text-center text-slate-600">{zoom}%</span>
                  <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg" onClick={() => setZoom(Math.min(200, zoom + 10))}><ZoomIn className="h-4 w-4" /></Button>
                </div>

                <div className="flex items-center gap-2 bg-white/90 backdrop-blur shadow-sm rounded-xl p-1 border">
                  <Button variant={showGrid ? "secondary" : "ghost"} size="icon" className="h-8 w-8 rounded-lg" onClick={() => setShowGrid(!showGrid)}><Grid className="h-4 w-4" /></Button>
                  <div className="w-px h-4 bg-slate-200 mx-1" />
                  <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-red-500" onClick={() => canvasRef.current?.clear()}><Trash2 className="h-4 w-4" /></Button>
                </div>
              </div>

              {/* Dominant Centered Canvas */}
              <div className="relative flex-1 w-full flex items-center justify-center p-12">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: zoom / 100 }}
                  className="w-full max-w-4xl aspect-[4/3] relative bg-white rounded-2xl shadow-2xl border-[12px] border-white overflow-hidden ring-1 ring-slate-200"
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

              {/* 6. Bottom Editing Toolbar */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 z-20">
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="bg-white/90 backdrop-blur-xl border-4 border-white shadow-2xl rounded-[2.5rem] p-2 flex items-center gap-4 px-6"
                >
                  <div className="h-10 w-10 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                    <Settings2 className="h-5 w-5" />
                  </div>
                  <div className="h-8 w-px bg-slate-200" />
                  <ColorPalette currentColor={color} currentSize={size} onColorChange={setColor} onSizeChange={setSize} />
                </motion.div>
              </div>
            </div>

            {/* 5. Right Resource Panel (300px) */}
            <aside className="w-[300px] border-l bg-white flex flex-col z-30 shadow-sm">
              <div className="p-4 border-b bg-slate-50/50 flex items-center justify-between">
                <h2 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Resource Panel</h2>
                <Badge variant="outline" className="text-[9px] font-bold text-indigo-600 border-indigo-100 bg-indigo-50">Active</Badge>
              </div>
              <ScrollArea className="flex-1">
                <div className="p-4 space-y-4">
                  <Accordion type="multiple" defaultValue={['ai-mentor', 'blueprints']} className="w-full space-y-4">
                    
                    {/* AI Mentor Card */}
                    <AccordionItem value="ai-mentor" className="border rounded-2xl px-4 bg-slate-50/50 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                      <AccordionTrigger className="hover:no-underline py-4 group">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform shadow-sm">
                            <Sparkles className="h-4 w-4" />
                          </div>
                          <span className="text-xs font-black uppercase tracking-widest text-indigo-950">AI Mentor</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4">
                        <ArtChallenge onApplyPalette={(colors) => setColor(colors[0])} />
                      </AccordionContent>
                    </AccordionItem>

                    {/* Blueprints Card */}
                    <AccordionItem value="blueprints" className="border rounded-2xl px-4 bg-slate-50/50 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                      <AccordionTrigger className="hover:no-underline py-4 group">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform shadow-sm">
                            <LayoutTemplate className="h-4 w-4" />
                          </div>
                          <span className="text-xs font-black uppercase tracking-widest text-indigo-950">Blueprints</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4">
                        <div className="grid grid-cols-1 gap-2">
                          {templates.map((temp) => (
                            <Card key={temp.id} className="p-2 hover:border-emerald-500 cursor-pointer transition-all group overflow-hidden bg-white" onClick={() => canvasRef.current?.applyTemplate(temp.img)}>
                              <div className="relative h-16 rounded-lg overflow-hidden mb-2">
                                <img src={temp.img} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500" alt="" />
                                <div className="absolute inset-0 bg-emerald-900/10" />
                              </div>
                              <div className="flex items-center justify-between px-1">
                                <span className="font-bold text-[10px] text-slate-700">{temp.title}</span>
                                <ChevronRight className="h-3 w-3 text-slate-400" />
                              </div>
                            </Card>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    {/* Stickers Card */}
                    <AccordionItem value="stickers" className="border rounded-2xl px-4 bg-slate-50/50 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                      <AccordionTrigger className="hover:no-underline py-4 group">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 group-hover:scale-110 transition-transform shadow-sm">
                            <StampIcon className="h-4 w-4" />
                          </div>
                          <span className="text-xs font-black uppercase tracking-widest text-indigo-950">Stickers</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4">
                        <StickerPanel onSelectSticker={(s) => { setSticker(s); setTool('stamp'); }} />
                      </AccordionContent>
                    </AccordionItem>

                    {/* Resources Card */}
                    <AccordionItem value="resources" className="border rounded-2xl px-4 bg-slate-50/50 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                      <AccordionTrigger className="hover:no-underline py-4 group">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform shadow-sm">
                            <Library className="h-4 w-4" />
                          </div>
                          <span className="text-xs font-black uppercase tracking-widest text-indigo-950">Resources</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4 space-y-4">
                        <div className="grid grid-cols-2 gap-2">
                          <Button variant="outline" className="rounded-xl h-14 flex-col gap-1 text-[9px] font-black bg-white border-2 hover:border-blue-500 hover:text-blue-600 transition-all"><ImageIcon className="h-4 w-4 text-cyan-600" /> Image</Button>
                          <Button variant="outline" className="rounded-xl h-14 flex-col gap-1 text-[9px] font-black bg-white border-2 hover:border-rose-500 hover:text-rose-600 transition-all"><FileText className="h-4 w-4 text-rose-600" /> Report</Button>
                        </div>
                        <div className="space-y-4 bg-white p-4 rounded-xl border-2">
                          <div className="space-y-3">
                            <label className="text-[9px] font-black flex items-center justify-between uppercase tracking-widest text-slate-400"><span>Brightness</span> <Sun className="h-3 w-3" /></label>
                            <Slider defaultValue={[50]} max={100} step={1} className="[&_[role=slider]]:h-4 [&_[role=slider]]:w-4" />
                          </div>
                          <div className="space-y-3">
                            <label className="text-[9px] font-black flex items-center justify-between uppercase tracking-widest text-slate-400"><span>Contrast</span> <Contrast className="h-3 w-3" /></label>
                            <Slider defaultValue={[50]} max={100} step={1} className="[&_[role=slider]]:h-4 [&_[role=slider]]:w-4" />
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                  </Accordion>
                </div>
              </ScrollArea>
              
              <div className="p-4 border-t bg-slate-50 flex items-center justify-center gap-2">
                <CheckCircle2 className="h-3 w-3 text-green-500" />
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Workspace v2.0 Ready</p>
              </div>
            </aside>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}