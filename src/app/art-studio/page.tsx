"use client"

import React, { useState, useRef } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Download,
  Save,
  Loader2,
  Palette,
  Sparkles,
  Grid,
  ZoomIn,
  ZoomOut,
  Trash2,
  LayoutTemplate,
  Stamp as StampIcon,
  Type,
  MousePointer2,
  Plus,
  Bold,
  Italic,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Layers,
  ChevronRight,
  Undo2,
  Redo2
} from "lucide-react"

import { useToast } from "@/hooks/use-toast"
import { CanvasBoard, type CanvasHandle } from "@/components/art/canvas-board"
import { ColorPalette } from "@/components/art/color-palette"
import { StickerPanel } from "@/components/art/sticker-panel"
import { ArtChallenge } from "@/components/art/art-challenge"
import { useUser, useFirestore } from "@/firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"

import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"

import { MascotCharacter } from "@/components/mascot/mascot-character"
import { Separator } from "@/components/ui/separator"

export default function CreativeWorkspace() {
  const { user } = useUser()
  const db = useFirestore()
  const { toast } = useToast()

  const canvasRef = useRef<CanvasHandle>(null)

  const [tool, setTool] = useState("select")
  const [color, setColor] = useState("#3b82f6")
  const [size, setSize] = useState(5)
  const [zoom, setZoom] = useState(100)
  const [showGrid, setShowGrid] = useState(true)

  const [fontFamily, setFontFamily] = useState("Arial")
  const [fontSize, setFontSize] = useState(24)
  const [bold, setBold] = useState(false)
  const [italic, setItalic] = useState(false)
  const [align, setAlign] = useState("left")
  const [gradient, setGradient] = useState(false)

  const [isSaving, setIsSaving] = useState(false)

  const [showAI, setShowAI] = useState(true)
  const [showStickers, setShowStickers] = useState(false)
  const [showAssets, setShowAssets] = useState(false)

  const [slides, setSlides] = useState([{ id: 1 }])
  const [activeSlide, setActiveSlide] = useState(1)

  const handleSaveProject = async () => {
    if (!user || !db) return
    setIsSaving(true)
    const snapshot = canvasRef.current?.getSnapshot()
    if (!snapshot) {
      setIsSaving(false)
      return
    }

    try {
      await addDoc(collection(db, "user_artworks"), {
        userId: user.uid,
        imageUrl: snapshot,
        timestamp: serverTimestamp(),
        title: "Untitled Masterpiece",
        type: "canvas"
      })

      toast({
        title: "Masterpiece Saved!",
        description: "+50 XP added to your rank.",
        className: "bg-indigo-600 text-white rounded-2xl"
      })
    } catch {
      toast({
        title: "Sync Error",
        description: "Could not save to the cloud.",
        variant: "destructive"
      })
    }
    setIsSaving(false)
  }

  const addSlide = () => {
    const newId = slides.length + 1
    setSlides([...slides, { id: newId }])
    setActiveSlide(newId)
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-100/50">
        <AppSidebar />
        <SidebarInset className="flex flex-col min-h-screen relative overflow-hidden">
          
          {/* 1. TOP FLOATING DOCK (HEADER & TOOLBAR MERGED) */}
          <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-auto max-w-[90vw]">
            <div className="bg-white/70 backdrop-blur-xl border border-white shadow-2xl rounded-3xl p-2 flex items-center gap-2">
              
              <div className="flex items-center gap-1 px-2 border-r border-slate-200/50">
                <SidebarTrigger className="h-9 w-9 rounded-xl hover:bg-slate-100" />
                <div className="h-8 w-px bg-slate-200/50 mx-1" />
                <h1 className="text-sm font-black text-indigo-600 hidden md:block">Studio</h1>
              </div>

              {/* TOOL GROUP: SELECT/TEXT */}
              <div className="flex items-center gap-1">
                <Button 
                  variant={tool === "select" ? "secondary" : "ghost"} 
                  size="icon" 
                  onClick={() => setTool("select")}
                  className={cn("h-10 w-10 rounded-xl transition-all hover:scale-110", tool === "select" && "bg-indigo-50 text-indigo-600")}
                >
                  <MousePointer2 className="h-5 w-5" />
                </Button>
                <Button 
                  variant={tool === "text" ? "secondary" : "ghost"} 
                  size="icon" 
                  onClick={() => setTool("text")}
                  className={cn("h-10 w-10 rounded-xl transition-all hover:scale-110", tool === "text" && "bg-indigo-50 text-indigo-600")}
                >
                  <Type className="h-5 w-5" />
                </Button>
              </div>

              <Separator orientation="vertical" className="h-6 opacity-50" />

              {/* FONT CONTROLS */}
              <div className="hidden lg:flex items-center gap-1">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-10 rounded-xl text-xs font-bold gap-2 px-3">
                      {fontFamily} <ChevronRight className="h-3 w-3 rotate-90" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="rounded-2xl">
                    {["Arial", "Poppins", "Roboto", "Courier New"].map(f => (
                      <DropdownMenuItem key={f} onClick={() => setFontFamily(f)} className="font-medium rounded-lg">{f}</DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                <input 
                  type="number" 
                  value={fontSize} 
                  onChange={(e) => setFontSize(Number(e.target.value))} 
                  className="w-12 h-10 bg-transparent text-center text-xs font-bold border-none focus:ring-0"
                />

                <Button onClick={() => setBold(!bold)} variant={bold ? "secondary" : "ghost"} size="icon" className="h-10 w-10 rounded-xl">
                  <Bold className="h-4 w-4" />
                </Button>
                <Button onClick={() => setItalic(!italic)} variant={italic ? "secondary" : "ghost"} size="icon" className="h-10 w-10 rounded-xl">
                  <Italic className="h-4 w-4" />
                </Button>
              </div>

              <Separator orientation="vertical" className="h-6 opacity-50" />

              {/* COLOR & PANELS */}
              <div className="flex items-center gap-1">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl p-1">
                      <div className="w-full h-full rounded-lg shadow-inner ring-2 ring-white" style={{ background: color }} />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="rounded-3xl border-none shadow-2xl p-4 w-auto">
                    <ColorPalette currentColor={color} onColorChange={setColor} />
                  </PopoverContent>
                </Popover>

                <Button onClick={() => setShowAI(!showAI)} variant={showAI ? "secondary" : "ghost"} size="icon" className={cn("h-10 w-10 rounded-xl transition-all", showAI && "bg-amber-50 text-amber-600")}>
                  <Sparkles className="h-5 w-5" />
                </Button>
                <Button onClick={() => setShowStickers(!showStickers)} variant={showStickers ? "secondary" : "ghost"} size="icon" className={cn("h-10 w-10 rounded-xl transition-all", showStickers && "bg-purple-50 text-purple-600")}>
                  <StampIcon className="h-5 w-5" />
                </Button>
                <Button onClick={() => setShowAssets(!showAssets)} variant={showAssets ? "secondary" : "ghost"} size="icon" className={cn("h-10 w-10 rounded-xl transition-all", showAssets && "bg-blue-50 text-blue-600")}>
                  <Layers className="h-5 w-5" />
                </Button>
              </div>

              <Separator orientation="vertical" className="h-6 opacity-50" />

              {/* EXPORT / SAVE */}
              <div className="flex items-center gap-1 px-2">
                <Button variant="ghost" size="icon" onClick={() => canvasRef.current?.download()} className="h-10 w-10 rounded-xl hover:bg-green-50 hover:text-green-600">
                  <Download className="h-5 w-5" />
                </Button>
                <Button 
                  onClick={handleSaveProject} 
                  disabled={isSaving}
                  className="h-10 rounded-xl px-4 bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-95"
                >
                  {isSaving ? <Loader2 className="animate-spin h-4 w-4" /> : <Save className="h-4 w-4 mr-2" />}
                  Save
                </Button>
              </div>
            </div>
          </div>

          {/* 2. FLOATING LEFT SLIDES STRIP */}
          <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40">
            <div className="bg-white/70 backdrop-blur-xl border border-white shadow-xl rounded-[2rem] p-2 flex flex-col gap-3">
              <div className="flex flex-col gap-2 max-h-[60vh] overflow-y-auto px-1 scrollbar-hide">
                {slides.map(s => (
                  <button 
                    key={s.id} 
                    onClick={() => setActiveSlide(s.id)} 
                    className={cn(
                      "w-12 h-16 rounded-xl border-2 transition-all flex items-center justify-center text-[10px] font-black",
                      activeSlide === s.id 
                        ? "bg-indigo-600 border-indigo-600 text-white shadow-lg scale-110" 
                        : "bg-white border-slate-100 text-slate-400 hover:border-indigo-200"
                    )}
                  >
                    {s.id}
                  </button>
                ))}
              </div>
              <Separator className="opacity-50" />
              <Button onClick={addSlide} variant="ghost" size="icon" className="h-12 w-12 rounded-2xl bg-indigo-50 text-indigo-600 hover:bg-indigo-100">
                <Plus className="h-6 w-6" />
              </Button>
            </div>
          </div>

          {/* 3. MAIN CANVAS AREA */}
          <main className="flex-1 flex justify-center items-center p-12 mt-16 overflow-auto">
            <motion.div 
              animate={{ scale: zoom / 100 }} 
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-white w-[1000px] h-[700px] relative shadow-[0_30px_100px_rgba(0,0,0,0.1)] rounded-2xl border border-white"
            >
              {showGrid && (
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#6366f1 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
              )}

              <CanvasBoard
                ref={canvasRef}
                tool={tool}
                color={color}
                size={size}
                fontFamily={fontFamily}
                fontSize={fontSize}
                bold={bold}
                italic={italic}
                align={align}
                gradient={gradient}
              />
            </motion.div>
          </main>

          {/* 4. FLOATING RIGHT PANELS */}
          <AnimatePresence>
            {showAI && (
              <motion.div 
                initial={{ x: 300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 300, opacity: 0 }}
                className="fixed right-6 top-24 w-72 z-40"
              >
                <div className="bg-white/80 backdrop-blur-xl border border-white shadow-2xl rounded-[2.5rem] overflow-hidden">
                  <ArtChallenge onApplyPalette={(c) => setColor(c[0])} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showStickers && (
              <motion.div 
                initial={{ x: 300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 300, opacity: 0 }}
                className="fixed right-6 bottom-24 w-72 z-40"
              >
                <div className="bg-white/80 backdrop-blur-xl border border-white shadow-2xl rounded-[2.5rem] p-4">
                  <h3 className="text-xs font-black uppercase tracking-widest text-indigo-600 mb-4 px-2">Sticker Box</h3>
                  <StickerPanel onSelectSticker={(s) => console.log(s)} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ZOOM CONTROLS (BOTTOM CENTER) */}
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
            <div className="bg-white/70 backdrop-blur-xl border border-white shadow-xl rounded-2xl flex items-center px-4 h-12 gap-4">
              <Button variant="ghost" size="icon" onClick={() => setZoom(Math.max(25, zoom - 10))} className="h-8 w-8"><ZoomOut className="h-4 w-4" /></Button>
              <span className="text-xs font-black tabular-nums w-8 text-center">{zoom}%</span>
              <Button variant="ghost" size="icon" onClick={() => setZoom(Math.min(200, zoom + 10))} className="h-8 w-8"><ZoomIn className="h-4 w-4" /></Button>
              <div className="h-6 w-px bg-slate-200" />
              <Button variant="ghost" size="icon" onClick={() => setShowGrid(!showGrid)} className={cn("h-8 w-8 rounded-lg", showGrid && "bg-indigo-50 text-indigo-600")}><Grid className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon" onClick={() => canvasRef.current?.clear()} className="h-8 w-8 rounded-lg text-red-400 hover:text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4" /></Button>
            </div>
          </div>

          {/* MASCOT */}
          <div className="fixed bottom-8 right-8 z-50 pointer-events-none">
            <MascotCharacter state="thinking" message="Double click text to edit!" size="lg" className="pointer-events-auto" />
          </div>

        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}