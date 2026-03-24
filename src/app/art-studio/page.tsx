"use client"

import React, { useState, useRef, useEffect } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Download,
  Save,
  Loader2,
  Palette,
  Grid,
  ZoomIn,
  ZoomOut,
  Trash2,
  Type,
  MousePointer2,
  Bold,
  Italic,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Plus,
  Layers,
  Sparkles,
  Sticker,
  Image as ImageIcon,
  Undo2,
  Redo2
} from "lucide-react"

import { CanvasBoard, type CanvasHandle } from "@/components/art/canvas-board"
import { StickerPanel } from "@/components/art/sticker-panel"
import { ArtChallenge } from "@/components/art/art-challenge"
import { MascotCharacter } from "@/components/mascot/mascot-character"
import Draggable from "@/components/ui/draggable"

import { useUser, useFirestore } from "@/firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { motion, AnimatePresence } from "framer-motion"

export default function CreativeWorkspace() {
  const { user } = useUser()
  const db = useFirestore()
  const canvasRef = useRef<CanvasHandle>(null)

  // CANVAS STATES
  const [tool, setTool] = useState("select")
  const [color, setColor] = useState("#3b82f6")
  const [zoom, setZoom] = useState(100)
  const [showGrid, setShowGrid] = useState(true)
  const [bold, setBold] = useState(false)
  const [italic, setItalic] = useState(false)
  const [align, setAlign] = useState("left")

  // UI STATES
  const [isSaving, setIsSaving] = useState(false)
  const [activePanel, setActivePanel] = useState<string | null>("ai")
  const [slides, setSlides] = useState([{ id: "1", thumbnail: "" }])
  const [currentSlide, setCurrentSlide] = useState(0)

  const handleSave = async () => {
    if (!user || !db) return
    setIsSaving(true)
    const snapshot = canvasRef.current?.getSnapshot()
    if (!snapshot) return
    try {
      await addDoc(collection(db, "user_artworks"), {
        userId: user.uid,
        imageUrl: snapshot,
        timestamp: serverTimestamp()
      })
    } catch (e) {
      console.error(e)
    }
    setIsSaving(false)
  }

  const addSlide = () => {
    setSlides([...slides, { id: Math.random().toString(), thumbnail: "" }])
    setCurrentSlide(slides.length)
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50 overflow-hidden">
        <AppSidebar />
        <SidebarInset className="relative flex flex-col">
          
          {/* 1. FLOATING GLASS DOCK (TOP) */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 z-40 w-max">
            <motion.div 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="bg-white/80 backdrop-blur-xl border border-white/40 shadow-2xl rounded-full px-6 py-3 flex items-center gap-4"
            >
              {/* Tools */}
              <div className="flex items-center gap-1 border-r border-slate-200 pr-4">
                <button 
                  onClick={() => setTool("select")}
                  className={`p-2 rounded-full transition-all hover:scale-110 ${tool === "select" ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" : "text-slate-600 hover:bg-slate-100"}`}
                >
                  <MousePointer2 size={20} />
                </button>
                <button 
                  onClick={() => setTool("text")}
                  className={`p-2 rounded-full transition-all hover:scale-110 ${tool === "text" ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" : "text-slate-600 hover:bg-slate-100"}`}
                >
                  <Type size={20} />
                </button>
              </div>

              {/* Text Styling */}
              <div className="flex items-center gap-1 border-r border-slate-200 pr-4">
                <button 
                  onClick={() => setBold(!bold)}
                  className={`p-2 rounded-full transition-all ${bold ? "bg-slate-200 text-indigo-600" : "text-slate-600 hover:bg-slate-100"}`}
                >
                  <Bold size={18} />
                </button>
                <button 
                  onClick={() => setItalic(!italic)}
                  className={`p-2 rounded-full transition-all ${italic ? "bg-slate-200 text-indigo-600" : "text-slate-600 hover:bg-slate-100"}`}
                >
                  <Italic size={18} />
                </button>
                <div className="w-px h-6 bg-slate-200 mx-1" />
                <button onClick={() => setAlign("left")} className={`p-2 rounded-full ${align === "left" ? "text-indigo-600" : "text-slate-400"}`}><AlignLeft size={18}/></button>
                <button onClick={() => setAlign("center")} className={`p-2 rounded-full ${align === "center" ? "text-indigo-600" : "text-slate-400"}`}><AlignCenter size={18}/></button>
                <button onClick={() => setAlign("right")} className={`p-2 rounded-full ${align === "right" ? "text-indigo-600" : "text-slate-400"}`}><AlignRight size={18}/></button>
              </div>

              {/* Colors & Utils */}
              <div className="flex items-center gap-3">
                <div className="relative group">
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="w-10 h-10 rounded-full border-2 border-white shadow-sm cursor-pointer p-0 overflow-hidden"
                  />
                </div>
                <div className="w-px h-6 bg-slate-200" />
                <button onClick={() => canvasRef.current?.undo()} className="p-2 text-slate-600 hover:text-indigo-600"><Undo2 size={18}/></button>
                <button onClick={() => canvasRef.current?.redo()} className="p-2 text-slate-600 hover:text-indigo-600"><Redo2 size={18}/></button>
                <button onClick={() => canvasRef.current?.clear()} className="p-2 text-red-400 hover:text-red-600"><Trash2 size={18}/></button>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 ml-4">
                <Button variant="ghost" size="icon" className="rounded-full" onClick={() => canvasRef.current?.download()}><Download size={18}/></Button>
                <Button onClick={handleSave} className="rounded-full bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-200 px-6 gap-2">
                  {isSaving ? <Loader2 className="animate-spin" size={18}/> : <Save size={18}/>}
                  Save
                </Button>
              </div>
            </motion.div>
          </div>

          {/* 2. FLOATING SLIDE BAR (LEFT) */}
          <div className="absolute left-6 top-1/2 -translate-y-1/2 z-30">
            <Card className="rounded-full border-none shadow-2xl bg-white/80 backdrop-blur-xl p-2 flex flex-col gap-3">
              <div className="flex flex-col gap-2 max-h-[400px] overflow-y-auto px-1 py-4">
                {slides.map((slide, idx) => (
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    key={slide.id}
                    onClick={() => setCurrentSlide(idx)}
                    className={`w-12 h-12 rounded-2xl border-2 transition-all flex items-center justify-center font-black ${currentSlide === idx ? "border-indigo-600 bg-indigo-50 text-indigo-600" : "border-transparent bg-slate-100 text-slate-400"}`}
                  >
                    {idx + 1}
                  </motion.button>
                ))}
                <button 
                  onClick={addSlide}
                  className="w-12 h-12 rounded-2xl border-2 border-dashed border-slate-300 text-slate-400 hover:border-indigo-400 hover:text-indigo-600 flex items-center justify-center transition-all"
                >
                  <Plus size={20} />
                </button>
              </div>
              <div className="w-full h-px bg-slate-200" />
              <button className="p-4 text-slate-400 hover:text-indigo-600"><Layers size={20} /></button>
            </Card>
          </div>

          {/* 3. MAIN CANVAS AREA */}
          <main className="flex-1 flex justify-center items-center p-12 bg-slate-100">
            <div className="relative group">
              <motion.div
                style={{ transform: `scale(${zoom / 100})` }}
                className="bg-white shadow-[0_30px_100px_-20px_rgba(0,0,0,0.15)] rounded-2xl w-[1000px] h-[700px] relative overflow-hidden"
              >
                {showGrid && (
                  <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{
                      backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
                      backgroundSize: "20px 20px"
                    }} />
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

              {/* Canvas Utils Floating */}
              <div className="absolute -right-16 top-0 flex flex-col gap-2">
                <button onClick={() => setZoom(z => Math.min(z + 10, 200))} className="p-3 bg-white shadow-xl rounded-2xl text-slate-600 hover:text-indigo-600"><ZoomIn size={20}/></button>
                <button onClick={() => setZoom(z => Math.max(z - 10, 50))} className="p-3 bg-white shadow-xl rounded-2xl text-slate-600 hover:text-indigo-600"><ZoomOut size={20}/></button>
                <button onClick={() => setShowGrid(!showGrid)} className={`p-3 bg-white shadow-xl rounded-2xl ${showGrid ? "text-indigo-600" : "text-slate-400"}`}><Grid size={20}/></button>
              </div>
            </div>
          </main>

          {/* 4. FLOATING PANELS (RIGHT) */}
          <div className="absolute right-6 top-24 bottom-6 w-80 z-30 flex flex-col gap-4 pointer-events-none">
            
            {/* Panel Selector Tabs */}
            <div className="flex bg-white/80 backdrop-blur-xl p-1 rounded-2xl shadow-xl pointer-events-auto border border-white self-center mb-2">
              <button onClick={() => setActivePanel("ai")} className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${activePanel === "ai" ? "bg-indigo-600 text-white" : "text-slate-500"}`}><Sparkles size={14} className="inline mr-2"/>AI</button>
              <button onClick={() => setActivePanel("stickers")} className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${activePanel === "stickers" ? "bg-indigo-600 text-white" : "text-slate-500"}`}><Sticker size={14} className="inline mr-2"/>Stickers</button>
              <button onClick={() => setActivePanel("assets")} className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${activePanel === "assets" ? "bg-indigo-600 text-white" : "text-slate-500"}`}><ImageIcon size={14} className="inline mr-2"/>Assets</button>
            </div>

            <AnimatePresence mode="wait">
              {activePanel === "ai" && (
                <Draggable key="ai" className="pointer-events-auto">
                  <motion.div initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 50, opacity: 0 }}>
                    <Card className="rounded-[2.5rem] border-none shadow-2xl bg-white/90 backdrop-blur-xl overflow-hidden">
                      <ArtChallenge onApplyPalette={(c) => setColor(c[0])} />
                    </Card>
                  </motion.div>
                </Draggable>
              )}

              {activePanel === "stickers" && (
                <Draggable key="stickers" className="pointer-events-auto">
                  <motion.div initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 50, opacity: 0 }}>
                    <Card className="rounded-[2.5rem] border-none shadow-2xl bg-white/90 backdrop-blur-xl p-6">
                      <h3 className="text-sm font-black uppercase text-slate-400 mb-4 tracking-widest">Sticker Pack</h3>
                      <StickerPanel onSelectSticker={(s) => canvasRef.current?.addSticker(s)} />
                    </Card>
                  </motion.div>
                </Draggable>
              )}
            </AnimatePresence>
          </div>

          {/* 5. MASCOT (FIXED) */}
          <div className="fixed bottom-8 left-8 z-50">
            <MascotCharacter
              state="thinking"
              message="Let's make something amazing! 🎨"
              size="lg"
            />
          </div>

        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
