"use client"

import React, { useState, useRef, useMemo } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { 
  Palette, 
  Download, 
  Save, 
  Undo2, 
  Redo2, 
  Maximize2,
  LayoutTemplate,
  Loader2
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

const templates = [
  { id: 'solar', title: 'Solar System', color: 'bg-indigo-500', img: 'https://picsum.photos/seed/art-solar/800/600' },
  { id: 'body', title: 'Human Body', color: 'bg-red-500', img: 'https://picsum.photos/seed/art-body/800/600' },
  { id: 'water', title: 'Water Cycle', color: 'bg-blue-500', img: 'https://picsum.photos/seed/art-water/800/600' },
  { id: 'jungle', title: 'Rainforest', color: 'bg-green-500', img: 'https://picsum.photos/seed/art-jungle/800/600' }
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
      <div className="flex min-h-screen bg-[#f5f3ff] w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/70 backdrop-blur-md sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-bold text-indigo-700 flex items-center gap-2">
                <Palette className="h-6 w-6" /> Digital Creative Lab
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="rounded-xl font-bold gap-2 bg-white border-indigo-100 hidden sm:flex" 
                onClick={() => canvasRef.current?.download()}
              >
                <Download className="h-4 w-4" /> Export
              </Button>
              <Button 
                size="sm" 
                className="rounded-xl font-black gap-2 bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200" 
                onClick={handleSaveProject}
                disabled={isSaving}
              >
                {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                {isSaving ? "Saving..." : "Save Work"}
              </Button>
            </div>
          </header>

          <main className="p-4 md:p-8 max-w-7xl mx-auto space-y-6 w-full h-[calc(100vh-4rem)] flex flex-col">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 overflow-hidden">
              {/* Left Toolbar */}
              <ToolPanel 
                activeTool={tool} 
                onToolChange={setTool} 
                onClear={() => canvasRef.current?.clear()} 
              />

              {/* Main Canvas Area */}
              <div className="lg:col-span-8 flex flex-col gap-4 h-full">
                <Card className="flex-1 rounded-[3rem] shadow-2xl overflow-hidden bg-white border-8 border-white/80 relative cursor-crosshair">
                  <CanvasBoard 
                    ref={canvasRef}
                    tool={tool}
                    color={color}
                    size={size}
                    stampEmoji={sticker}
                    onSaveHistory={handleSaveHistory}
                  />
                  <div className="absolute top-6 right-6 flex flex-col gap-3">
                    <Button size="icon" variant="secondary" className="rounded-xl shadow-lg bg-white/90" onClick={handleUndo} disabled={historyIndex <= 0}><Undo2 className="h-5 w-5" /></Button>
                    <Button size="icon" variant="secondary" className="rounded-xl shadow-lg bg-white/90" onClick={handleRedo} disabled={historyIndex >= history.length - 1}><Redo2 className="h-5 w-5" /></Button>
                    <Button size="icon" variant="secondary" className="rounded-xl shadow-lg bg-white/90 hidden sm:flex"><Maximize2 className="h-5 w-5" /></Button>
                  </div>
                </Card>

                <ColorPalette 
                  currentColor={color} 
                  currentSize={size} 
                  onColorChange={setColor} 
                  onSizeChange={setSize} 
                />
              </div>

              {/* Design Panel */}
              <div className="lg:col-span-3 flex flex-col gap-5 h-full overflow-y-auto pr-1 scrollbar-hide">
                <ArtChallenge onApplyPalette={(colors) => {
                  setColor(colors[0])
                  toast({ title: "Palette Applied", description: "Color set to AI recommendation." })
                }} />

                <Card className="rounded-[2.5rem] border-none shadow-xl bg-white p-5 space-y-4">
                  <h3 className="text-sm font-black flex items-center gap-2 uppercase tracking-widest text-indigo-700">
                    <LayoutTemplate className="h-4 w-4" /> Blueprints
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {templates.map((temp) => (
                      <button 
                        key={temp.id}
                        className="group flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-indigo-50 transition-all border border-transparent hover:border-indigo-100"
                        onClick={() => {
                          canvasRef.current?.applyTemplate(temp.img)
                          toast({ title: "Blueprint Applied", description: `Drawing on: ${temp.title}` })
                        }}
                      >
                        <div className={`h-12 w-12 rounded-xl ${temp.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform overflow-hidden relative`}>
                          <img src={temp.img} className="object-cover h-full w-full opacity-50" alt={temp.title} />
                        </div>
                        <span className="text-[9px] font-black uppercase text-center leading-tight text-muted-foreground">{temp.title}</span>
                      </button>
                    ))}
                  </div>
                </Card>

                <StickerPanel onSelectSticker={(s) => {
                  setSticker(s)
                  setTool('stamp')
                  toast({ title: "Sticker Ready!", description: "Click on the canvas to place your sticker." })
                }} />
              </div>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
