"use client"

import React, { useState, useRef } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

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
  Stamp as StampIcon,
  Type,
  MousePointer2,
  Bold,
  Italic,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Layers,
  Plus,
  Copy,
  ChevronLeft,
  ChevronRight
} from "lucide-react"

import { CanvasBoard, type CanvasHandle } from "@/components/art/canvas-board"
import { StickerPanel } from "@/components/art/sticker-panel"
import { ArtChallenge } from "@/components/art/art-challenge"
import { MascotCharacter } from "@/components/mascot/mascot-character"

import { useUser, useFirestore } from "@/firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"

import { motion, AnimatePresence } from "framer-motion"
import Draggable from "@/components/ui/draggable"
import { cn } from "@/lib/utils"

export default function CreativeWorkspace() {
  const { user } = useUser()
  const db = useFirestore()

  const canvasRef = useRef<CanvasHandle>(null)

  // SLIDE STATES
  const [slides, setSlides] = useState([{ id: "1", content: "" }])
  const [activeSlide, setActiveSlide] = useState(0)

  // TOOL STATES
  const [tool, setTool] = useState("select")
  const [color, setColor] = useState("#6366f1")
  const [zoom, setZoom] = useState(100)
  const [showGrid, setShowGrid] = useState(true)

  // TEXT STATES
  const [bold, setBold] = useState(false)
  const [italic, setItalic] = useState(false)
  const [align, setAlign] = useState("left")

  // PANEL STATES
  const [showAI, setShowAI] = useState(true)
  const [showStickers, setShowStickers] = useState(false)
  const [showAssets, setShowAssets] = useState(false)

  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    if (!user || !db) return
    setIsSaving(true)

    const snapshot = canvasRef.current?.getSnapshot()
    if (!snapshot) return

    await addDoc(collection(db, "user_artworks"), {
      userId: user.uid,
      imageUrl: snapshot,
      timestamp: serverTimestamp(),
      type: "artwork"
    })

    setIsSaving(false)
  }

  const addSlide = () => {
    setSlides([...slides, { id: Date.now().toString(), content: "" }])
    setActiveSlide(slides.length)
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-[#f1f5f9]">
        <AppSidebar />

        <SidebarInset className="relative flex flex-col overflow-hidden">
          {/* FLOATING HEADER / DOCK */}
          <header className="fixed top-6 left-1/2 -translate-x-1/2 z-[60] w-fit">
            <div className="flex items-center gap-2 px-6 py-2 rounded-full bg-white/70 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-white/40 ring-1 ring-black/5">
              
              {/* Tool Group */}
              <div className="flex items-center gap-1">
                {[
                  { id: "select", icon: MousePointer2, label: "Select" },
                  { id: "text", icon: Type, label: "Text" },
                ].map((t) => (
                  <Button
                    key={t.id}
                    variant="ghost"
                    size="icon"
                    onClick={() => setTool(t.id)}
                    className={cn(
                      "h-10 w-10 rounded-full transition-all hover:scale-110",
                      tool === t.id ? "bg-indigo-600 text-white shadow-lg" : "text-slate-600 hover:bg-slate-100"
                    )}
                    title={t.label}
                  >
                    <t.icon size={18} />
                  </Button>
                ))}
              </div>

              <div className="w-px h-6 bg-slate-200 mx-2" />

              {/* Formatting Group */}
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setBold(!bold)}
                  className={cn("h-10 w-10 rounded-full transition-all", bold ? "bg-indigo-100 text-indigo-600" : "text-slate-600")}
                >
                  <Bold size={18} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setItalic(!italic)}
                  className={cn("h-10 w-10 rounded-full transition-all", italic ? "bg-indigo-100 text-indigo-600" : "text-slate-600")}
                >
                  <Italic size={18} />
                </Button>
                <div className="flex bg-slate-100 rounded-full p-1 ml-1">
                  {[
                    { id: "left", icon: AlignLeft },
                    { id: "center", icon: AlignCenter },
                    { id: "right", icon: AlignRight },
                  ].map((a) => (
                    <button
                      key={a.id}
                      onClick={() => setAlign(a.id)}
                      className={cn(
                        "p-1.5 rounded-full transition-all",
                        align === a.id ? "bg-white shadow-sm text-indigo-600" : "text-slate-400 hover:text-slate-600"
                      )}
                    >
                      <a.icon size={14} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="w-px h-6 bg-slate-200 mx-2" />

              {/* Style Group */}
              <div className="flex items-center gap-2">
                <div className="relative group">
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="w-8 h-8 rounded-full border-2 border-white shadow-sm cursor-pointer overflow-hidden p-0"
                  />
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowAI(!showAI)}
                  className={cn("h-10 w-10 rounded-full", showAI ? "bg-purple-100 text-purple-600" : "text-slate-600")}
                >
                  <Sparkles size={18} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowStickers(!showStickers)}
                  className={cn("h-10 w-10 rounded-full", showStickers ? "bg-amber-100 text-amber-600" : "text-slate-600")}
                >
                  <StampIcon size={18} />
                </Button>
              </div>

              <div className="w-px h-6 bg-slate-200 mx-2" />

              {/* View Group */}
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" onClick={() => setZoom(z => Math.max(z - 10, 50))} className="h-10 w-10 rounded-full text-slate-600">
                  <ZoomOut size={18} />
                </Button>
                <span className="text-[10px] font-black text-slate-400 min-w-[32px] text-center">{zoom}%</span>
                <Button variant="ghost" size="icon" onClick={() => setZoom(z => Math.min(z + 10, 200))} className="h-10 w-10 rounded-full text-slate-600">
                  <ZoomIn size={18} />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setShowGrid(!showGrid)} 
                  className={cn("h-10 w-10 rounded-full ml-1", showGrid ? "text-indigo-600" : "text-slate-300")}
                >
                  <Grid size={18} />
                </Button>
              </div>

              <div className="w-px h-6 bg-slate-200 mx-2" />

              {/* Action Group */}
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={() => canvasRef.current?.clear()} className="h-10 w-10 rounded-full text-red-400 hover:text-red-600 hover:bg-red-50">
                  <Trash2 size={18} />
                </Button>
                <Button variant="outline" size="sm" className="rounded-full font-bold gap-2 px-4" onClick={() => canvasRef.current?.download()}>
                  <Download size={16} /> Export
                </Button>
                <Button size="sm" className="rounded-full font-bold gap-2 px-6 shadow-indigo-200 shadow-lg" onClick={handleSave}>
                  {isSaving ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />} Save
                </Button>
              </div>
            </div>
          </header>

          {/* SLIDE STRIP (LEFT) */}
          <aside className="fixed left-20 top-1/2 -translate-y-1/2 z-30">
            <Card className="rounded-full border-none shadow-xl bg-white/80 backdrop-blur-xl p-2 flex flex-col gap-3 border border-white/40">
              <div className="flex flex-col gap-2 max-h-[400px] overflow-y-auto px-1 scrollbar-hide">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    onClick={() => setActiveSlide(idx)}
                    className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center font-black text-xs transition-all",
                      activeSlide === idx ? "bg-indigo-600 text-white shadow-lg scale-110" : "bg-slate-100 text-slate-400 hover:bg-slate-200"
                    )}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
              <Button size="icon" variant="ghost" className="h-12 w-12 rounded-full bg-slate-50 text-indigo-600 hover:bg-indigo-50" onClick={addSlide}>
                <Plus size={20} />
              </Button>
            </Card>
          </aside>

          {/* CANVAS AREA */}
          <main className="flex-1 flex justify-center items-center p-20 bg-slate-100/50">
            <motion.div
              style={{ transform: `scale(${zoom / 100})` }}
              className="bg-white rounded-xl shadow-[0_20px_80px_rgba(0,0,0,0.1)] w-[1000px] h-[700px] relative transition-transform duration-300"
            >
              {showGrid && (
                <div
                  className="absolute inset-0 opacity-[0.03] pointer-events-none"
                  style={{
                    backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
                    backgroundSize: "24px 24px"
                  }}
                />
              )}

              <CanvasBoard
                ref={canvasRef}
                tool={tool}
                color={color}
                size={5}
                bold={bold}
                italic={italic}
                align={align}
              />
            </motion.div>
          </main>

          {/* FLOATING PANELS */}
          <AnimatePresence>
            {showAI && (
              <Draggable className="fixed right-8 top-24 z-50">
                <div className="w-72 bg-white/80 backdrop-blur-2xl rounded-[2.5rem] p-1 shadow-2xl border border-white/40 cursor-move overflow-hidden">
                  <ArtChallenge onApplyPalette={(c) => setColor(c[0])} />
                </div>
              </Draggable>
            )}

            {showStickers && (
              <Draggable className="fixed right-8 top-[450px] z-50">
                <Card className="w-72 bg-white/80 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl border border-white/40 cursor-move">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-black text-slate-800 text-sm uppercase tracking-widest flex items-center gap-2">
                        <StampIcon size={16} className="text-amber-500" /> Sticker Pack
                      </h3>
                      <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full" onClick={() => setShowStickers(false)}>
                        <ChevronRight size={14} />
                      </Button>
                    </div>
                    <StickerPanel onSelectSticker={(s) => console.log(s)} />
                  </CardContent>
                </Card>
              </Draggable>
            )}
          </AnimatePresence>

          {/* FLOATING MASCOT */}
          <div className="fixed bottom-10 right-10 z-[100]">
            <MascotCharacter 
              state="thinking" 
              message="This masterpiece is coming along great! 🎨" 
              size="lg" 
            />
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
