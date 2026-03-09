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
  Sparkles,
  Image as ImageIcon,
  Stamp,
  Minus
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

const templates = [
  { id: 'solar', title: 'Solar System', color: 'bg-indigo-500', img: 'https://picsum.photos/seed/art-solar/800/600' },
  { id: 'body', title: 'Human Body', color: 'bg-red-500', img: 'https://picsum.photos/seed/art-body/800/600' },
  { id: 'water', title: 'Water Cycle', color: 'bg-blue-500', img: 'https://picsum.photos/seed/art-water/800/600' },
  { id: 'jungle', title: 'Rainforest', color: 'bg-green-500', img: 'https://picsum.photos/seed/art-jungle/800/600' }
]

const backgroundThemes = [
  { id: 'space', name: 'Cosmic Night', color: '#0f172a' },
  { id: 'ocean', name: 'Deep Sea', color: '#0c4a6e' },
  { id: 'jungle', name: 'Amazon Green', color: '#064e3b' },
  { id: 'city', name: 'Cyber City', color: '#1e1b4b' },
  { id: 'blank', name: 'Classic White', color: '#ffffff' },
]

export default function ArtStudio() {
  const { user } = useUser()
  const db = useFirestore()
  const [tool, setTool] = useState<any>('brush')
  const [color, setColor] = useState("#3b82f6")
  const [size, setSize] = useState(5)
  const [sticker, setSticker] = useState("")
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [isSaving, setIsSaving] = useState(false)
  const canvasRef = useRef<CanvasHandle>(null)
  const { toast } = useToast()

  const handleSaveHistory = (dataUrl: string) => {
    const newHistory = history.slice(0, historyIndex + 1)
    newHistory.push(dataUrl)
    if (newHistory.length > 20) newHistory.shift()
    setHistory(newHistory)
    setHistoryIndex(newHistory.length - 1)
  }

  const handleUndo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1
      setHistoryIndex(newIndex)
      canvasRef.current?.applySnapshot(history[newIndex])
    }
  }

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1
      setHistoryIndex(newIndex)
      canvasRef.current?.applySnapshot(history[newIndex])
    }
  }

  const handleSaveProject = () => {
    if (!user || !db || isSaving) return
    
    setIsSaving(true)
    const snapshot = canvasRef.current?.getSnapshot()
    
    if (!snapshot) {
      setIsSaving(false)
      return
    }

    const artworkData = {
      userId: user.uid,
      title: `Explorer Masterpiece ${new Date().toLocaleDateString()}`,
      imageUrl: snapshot,
      timestamp: serverTimestamp(),
      type: 'digital-art'
    }

    const artworksRef = collection(db, "user_artworks")

    addDoc(artworksRef, artworkData)
      .then(() => {
        toast({ 
          title: "Masterpiece Saved!", 
          description: "Added to your Explorer Portfolio. +50 XP earned!",
          className: "bg-indigo-600 text-white rounded-2xl shadow-xl"
        })
      })
      .catch(async (error) => {
        const permissionError = new FirestorePermissionError({
          path: artworksRef.path,
          operation: 'create',
          requestResourceData: artworkData,
        });
        errorEmitter.emit('permission-error', permissionError);
      })
      .finally(() => setIsSaving(false))
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 w-full overflow-hidden">
        <AppSidebar />
        <SidebarInset className="flex flex-col">
          {/* Top Header Bar */}
          <header className="flex h-20 items-center justify-between px-8 border-b bg-white/40 backdrop-blur-xl sticky top-0 z-30">
            <div className="flex items-center gap-6">
              <SidebarTrigger className="hover:bg-indigo-50" />
              <div className="flex flex-col">
                <h1 className="text-xl font-black text-indigo-950 flex items-center gap-2 tracking-tight">
                  <Palette className="h-6 w-6 text-indigo-600" /> Digital Creative Lab
                </h1>
                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">Explorer Workspace v2.0</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center bg-white/50 p-1.5 rounded-2xl border border-indigo-100/50 shadow-sm mr-4">
                <Button size="icon" variant="ghost" className="rounded-xl h-10 w-10" onClick={handleUndo} disabled={historyIndex <= 0}>
                  <Undo2 className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="ghost" className="rounded-xl h-10 w-10" onClick={handleRedo} disabled={historyIndex >= history.length - 1}>
                  <Redo2 className="h-5 w-5" />
                </Button>
              </div>

              <Button 
                variant="outline" 
                className="rounded-2xl font-black gap-2 bg-white border-indigo-100 hidden sm:flex h-12 px-6 hover:bg-indigo-50 transition-all" 
                onClick={() => canvasRef.current?.download()}
              >
                <Download className="h-4 w-4" /> Export
              </Button>
              <Button 
                className="rounded-2xl font-black gap-2 bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-200 h-12 px-8 transition-all active:scale-95" 
                onClick={handleSaveProject}
                disabled={isSaving}
              >
                {isSaving ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
                {isSaving ? "Saving..." : "Save Work"}
              </Button>
            </div>
          </header>

          <main className="flex-1 flex overflow-hidden p-6 gap-6 relative">
            {/* Column 1: Left Tool Panel (80px target width) */}
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="w-20 shrink-0 z-20"
            >
              <ToolPanel 
                activeTool={tool} 
                onToolChange={setTool} 
                onClear={() => canvasRef.current?.clear()} 
              />
            </motion.div>

            {/* Column 2: Center Canvas Workspace (Flexible) */}
            <div className="flex-1 flex flex-col gap-6 items-center min-w-0">
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-full h-full flex items-center justify-center relative"
              >
                <Card className="w-full max-w-5xl aspect-[4/3] rounded-[3.5rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)] overflow-hidden bg-white border-[12px] border-white/90 relative cursor-crosshair group">
                  {/* Grid Overlay */}
                  <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
                  
                  <CanvasBoard 
                    ref={canvasRef}
                    tool={tool}
                    color={color}
                    size={size}
                    stampEmoji={sticker}
                    onSaveHistory={handleSaveHistory}
                  />

                  {/* Canvas HUD Controls */}
                  <div className="absolute top-8 right-8 flex flex-col gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Button size="icon" variant="secondary" className="rounded-2xl shadow-xl bg-white/95 backdrop-blur-md h-12 w-12 border border-white hover:scale-110"><Maximize2 className="h-5 w-5" /></Button>
                    <Button size="icon" variant="secondary" className="rounded-2xl shadow-xl bg-white/95 backdrop-blur-md h-12 w-12 border border-white hover:scale-110" onClick={() => canvasRef.current?.clear()}><Minus className="h-5 w-5 text-red-500" /></Button>
                  </div>
                </Card>
              </motion.div>

              {/* Lower Controls (Color/Size) */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="w-full max-w-3xl"
              >
                <ColorPalette 
                  currentColor={color} 
                  currentSize={size} 
                  onColorChange={setColor} 
                  onSizeChange={setSize} 
                />
              </motion.div>
            </div>

            {/* Column 3: Right Creative Panel (320px) */}
            <motion.aside 
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="w-80 flex flex-col gap-4 shrink-0 overflow-y-auto pr-2 scrollbar-hide pb-10"
            >
              <Accordion type="multiple" defaultValue={["ai-art", "blueprints", "stickers"]} className="space-y-4">
                {/* 1. AI Art Mentor Section */}
                <AccordionItem value="ai-art" className="border-none">
                  <ArtChallenge onApplyPalette={(colors) => {
                    setColor(colors[0])
                    toast({ title: "Palette Applied", description: "Color set to AI recommendation." })
                  }} />
                </AccordionItem>

                {/* 2. Blueprints (Templates) */}
                <AccordionItem value="blueprints" className="bg-white/80 backdrop-blur-sm rounded-[2.5rem] shadow-lg border-none px-6">
                  <AccordionTrigger className="hover:no-underline py-6 group">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                        <LayoutTemplate className="h-4 w-4" />
                      </div>
                      <span className="text-sm font-black uppercase tracking-widest text-indigo-950">Blueprints</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6">
                    <div className="grid grid-cols-2 gap-3">
                      {templates.map((temp) => (
                        <button 
                          key={temp.id}
                          className="group flex flex-col items-center gap-2 p-2 rounded-2xl hover:bg-indigo-50 transition-all border border-transparent hover:border-indigo-100"
                          onClick={() => {
                            canvasRef.current?.applyTemplate(temp.img)
                            toast({ title: "Blueprint Applied", description: `Drawing on: ${temp.title}` })
                          }}
                        >
                          <div className={`h-16 w-full rounded-xl ${temp.color} flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform overflow-hidden relative`}>
                            <img src={temp.img} className="object-cover h-full w-full opacity-50" alt={temp.title} />
                          </div>
                          <span className="text-[9px] font-black uppercase text-center leading-tight text-muted-foreground">{temp.title}</span>
                        </button>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* 3. Stickers Gallery */}
                <AccordionItem value="stickers" className="bg-white/80 backdrop-blur-sm rounded-[2.5rem] shadow-lg border-none px-6">
                  <AccordionTrigger className="hover:no-underline py-6 group">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 group-hover:scale-110 transition-transform">
                        <Stamp className="h-4 w-4" /> Stickers</span>
                      </div>
                      <span className="text-sm font-black uppercase tracking-widest text-orange-950">Stickers</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6">
                    <StickerPanel onSelectSticker={(s) => {
                      setSticker(s)
                      setTool('stamp')
                      toast({ title: "Sticker Ready!", description: "Click on the canvas to place your sticker." })
                    }} />
                  </AccordionContent>
                </AccordionItem>

                {/* 4. Background Themes */}
                <AccordionItem value="bg" className="bg-white/80 backdrop-blur-sm rounded-[2.5rem] shadow-lg border-none px-6">
                  <AccordionTrigger className="hover:no-underline py-6 group">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
                        <ImageIcon className="h-4 w-4" />
                      </div>
                      <span className="text-sm font-black uppercase tracking-widest text-emerald-950">Themes</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6">
                    <div className="space-y-2">
                      {backgroundThemes.map((theme) => (
                        <button 
                          key={theme.id}
                          className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-emerald-50 transition-colors group"
                          onClick={() => toast({ title: "Theme applied!", description: `${theme.name} theme is active.` })}
                        >
                          <div className="h-8 w-8 rounded-lg shadow-sm" style={{ backgroundColor: theme.color }} />
                          <span className="text-xs font-bold text-muted-foreground group-hover:text-emerald-700">{theme.name}</span>
                        </button>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>

                {/* 5. Layer Management (Visual Preview) */}
                <AccordionItem value="layers" className="bg-white/80 backdrop-blur-sm rounded-[2.5rem] shadow-lg border-none px-6">
                  <AccordionTrigger className="hover:no-underline py-6 group">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
                        <Layers className="h-4 w-4" />
                      </div>
                      <span className="text-sm font-black uppercase tracking-widest text-purple-950">Layers</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 bg-purple-50 rounded-2xl border border-purple-100">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-2 bg-purple-400 rounded-full" />
                          <span className="text-xs font-black text-purple-700">Art Canvas</span>
                        </div>
                        <ImageIcon className="h-3 w-3 text-purple-300" />
                      </div>
                      <div className="flex items-center justify-between p-3 bg-muted/30 rounded-2xl opacity-50">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-2 bg-muted rounded-full" />
                          <span className="text-xs font-bold">Sticker Overlay</span>
                        </div>
                        <Stamp className="h-3 w-3 text-muted-foreground/30" />
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </motion.aside>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
