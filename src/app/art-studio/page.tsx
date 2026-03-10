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
  Type,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Plus,
  Copy,
  FileText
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
  
  // Workspace Config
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

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-slate-50 w-full overflow-hidden">
        <AppSidebar />
        <SidebarInset className="flex flex-col">
          {/* Top Bar Navigation */}
          <header className="h-16 bg-white border-b shadow-sm z-40 flex items-center justify-between px-6">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <div className="h-8 w-px bg-slate-200 mx-2 hidden md:block" />
              <h1 className="text-base font-black text-indigo-950 tracking-tight flex items-center gap-2">
                <Palette className="h-5 w-5 text-indigo-600" /> Digital Creative Lab
              </h1>
            </div>

            <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl border">
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg"><Undo2 className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg"><Redo2 className="h-4 w-4" /></Button>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="rounded-xl font-bold gap-2 px-4" onClick={() => canvasRef.current?.download()}>
                <Download className="h-4 w-4" /> Export
              </Button>
              <Button size="sm" className="rounded-xl font-black bg-indigo-600 hover:bg-indigo-700 shadow-sm px-6" onClick={handleSaveProject} disabled={isSaving}>
                {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save Work
              </Button>
            </div>
          </header>

          <main className="flex-1 flex overflow-hidden">
            {/* Left: Tools Panel (70px) */}
            <ToolPanel activeTool={tool} onToolChange={setTool} onClear={() => canvasRef.current?.clear()} />

            {/* Center: Canvas Workspace */}
            <div className="flex-1 bg-slate-100 relative flex flex-col items-center overflow-hidden">
              {/* Canvas Action Bar */}
              <div className="w-full max-w-4xl flex items-center justify-between mt-6 px-4 z-10">
                <div className="flex items-center gap-2 bg-white/90 backdrop-blur shadow-sm rounded-xl p-1 border">
                  <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg" onClick={() => setZoom(Math.max(25, zoom - 10))}><ZoomOut className="h-4 w-4" /></Button>
                  <span className="text-[11px] font-black w-10 text-center text-slate-600">{zoom}%</span>
                  <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg" onClick={() => setZoom(Math.min(200, zoom + 10))}><ZoomIn className="h-4 w-4" /></Button>
                </div>

                <div className="flex items-center gap-2 bg-white/90 backdrop-blur shadow-sm rounded-xl p-1 border">
                  <Button variant={showGrid ? "secondary" : "ghost"} size="icon" className="h-9 w-9 rounded-lg" onClick={() => setShowGrid(!showGrid)}><Grid className="h-4 w-4" /></Button>
                  <div className="w-px h-5 bg-slate-200 mx-1" />
                  <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg text-red-500" onClick={() => canvasRef.current?.clear()}><Trash2 className="h-4 w-4" /></Button>
                </div>
              </div>

              {/* Workspace Scroll Container */}
              <div className="relative flex-1 w-full flex items-center justify-center p-8">
                <motion.div 
                  style={{ scale: zoom / 100 }}
                  className="w-full max-w-4xl aspect-[4/3] relative bg-white rounded-2xl shadow-xl border-[8px] border-white overflow-hidden"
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

              {/* Bottom Floating Palette */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 z-20">
                <ColorPalette currentColor={color} currentSize={size} onColorChange={setColor} onSizeChange={setSize} />
              </div>
            </div>

            {/* Right: Resources Panel (300px) */}
            <aside className="w-[300px] border-l bg-white flex flex-col z-30">
              <ScrollArea className="flex-1">
                <div className="p-5 space-y-6">
                  <Accordion type="multiple" defaultValue={['ai-mentor', 'blueprints']} className="w-full space-y-4">
                    
                    {/* AI Mentor Card */}
                    <AccordionItem value="ai-mentor" className="border rounded-2xl px-4 bg-slate-50/50 overflow-hidden shadow-sm">
                      <AccordionTrigger className="hover:no-underline py-4 group">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
                            <Sparkles className="h-4 w-4" />
                          </div>
                          <span className="text-sm font-black uppercase tracking-widest text-indigo-950">AI Mentor</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4">
                        <ArtChallenge onApplyPalette={(colors) => setColor(colors[0])} />
                      </AccordionContent>
                    </AccordionItem>

                    {/* Blueprints Card */}
                    <AccordionItem value="blueprints" className="border rounded-2xl px-4 bg-slate-50/50 overflow-hidden shadow-sm">
                      <AccordionTrigger className="hover:no-underline py-4 group">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
                            <LayoutTemplate className="h-4 w-4" />
                          </div>
                          <span className="text-sm font-black uppercase tracking-widest text-indigo-950">Blueprints</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4">
                        <div className="grid grid-cols-1 gap-3">
                          {templates.map((temp) => (
                            <Card key={temp.id} className="p-2.5 hover:border-emerald-500 cursor-pointer transition-all group overflow-hidden bg-white" onClick={() => canvasRef.current?.applyTemplate(temp.img)}>
                              <div className="relative h-20 rounded-xl overflow-hidden mb-2">
                                <img src={temp.img} className="object-cover w-full h-full group-hover:scale-110 transition-transform" alt="" />
                                <div className="absolute inset-0 bg-emerald-900/10" />
                              </div>
                              <div className="flex items-center justify-between px-1">
                                <span className="font-bold text-xs">{temp.title}</span>
                                <ChevronRight className="h-3 w-3 text-slate-400" />
                              </div>
                            </Card>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    {/* Stickers Card */}
                    <AccordionItem value="stickers" className="border rounded-2xl px-4 bg-slate-50/50 overflow-hidden shadow-sm">
                      <AccordionTrigger className="hover:no-underline py-4 group">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 group-hover:scale-110 transition-transform">
                            <StampIcon className="h-4 w-4" />
                          </div>
                          <span className="text-sm font-black uppercase tracking-widest text-indigo-950">Stickers</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4">
                        <StickerPanel onSelectSticker={(s) => { setSticker(s); setTool('stamp'); }} />
                      </AccordionContent>
                    </AccordionItem>

                    {/* Resources Card */}
                    <AccordionItem value="resources" className="border rounded-2xl px-4 bg-slate-50/50 overflow-hidden shadow-sm">
                      <AccordionTrigger className="hover:no-underline py-4 group">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                            <Library className="h-4 w-4" />
                          </div>
                          <span className="text-sm font-black uppercase tracking-widest text-indigo-950">Resources</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4 space-y-4">
                        <div className="grid grid-cols-2 gap-2">
                          <Button variant="outline" className="rounded-xl h-14 flex-col gap-1 text-[10px] font-black bg-white"><ImageIcon className="h-4 w-4 text-cyan-600" /> Image</Button>
                          <Button variant="outline" className="rounded-xl h-14 flex-col gap-1 text-[10px] font-black bg-white"><FileText className="h-4 w-4 text-rose-600" /> Report</Button>
                        </div>
                        <div className="space-y-3 bg-white p-3 rounded-xl border">
                          <div className="space-y-2">
                            <label className="text-[9px] font-black flex items-center justify-between uppercase tracking-widest text-slate-400"><span>Brightness</span> <Sun className="h-3 w-3" /></label>
                            <Slider defaultValue={[50]} max={100} step={1} />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[9px] font-black flex items-center justify-between uppercase tracking-widest text-slate-400"><span>Contrast</span> <Contrast className="h-3 w-3" /></label>
                            <Slider defaultValue={[50]} max={100} step={1} />
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                  </Accordion>
                </div>
              </ScrollArea>
              
              <div className="p-4 border-t bg-slate-50">
                <p className="text-[10px] font-bold text-slate-400 text-center uppercase tracking-widest">Workspace Season 1</p>
              </div>
            </aside>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
