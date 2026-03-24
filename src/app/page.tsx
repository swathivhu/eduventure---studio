"use client"

import React, { useState, useRef } from "react"

import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Button } from "@/components/ui/button"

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
AlignRight
} from "lucide-react"

import { CanvasBoard, type CanvasHandle } from "@/components/art/canvas-board"
import { StickerPanel } from "@/components/art/sticker-panel"
import { ArtChallenge } from "@/components/art/art-challenge"
import { MascotCharacter } from "@/components/mascot/mascot-character"

import { useUser, useFirestore } from "@/firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"

export default function CreativeWorkspace() {

const { user } = useUser()
const db = useFirestore()

const canvasRef = useRef<CanvasHandle>(null)

// STATES
const [tool, setTool] = useState("select")
const [color, setColor] = useState("#3b82f6")
const [zoom, setZoom] = useState(100)
const [showGrid, setShowGrid] = useState(true)

const [bold, setBold] = useState(false)
const [italic, setItalic] = useState(false)
const [align, setAlign] = useState("left")

const [isSaving, setIsSaving] = useState(false)

// SAVE
const handleSave = async () => {
  if (!user || !db) return

  setIsSaving(true)
  const snapshot = canvasRef.current?.getSnapshot()

  if (!snapshot) return

  await addDoc(collection(db, "user_artworks"), {
    userId: user.uid,
    imageUrl: snapshot,
    timestamp: serverTimestamp()
  })

  setIsSaving(false)
}

return(

<SidebarProvider>

<div className="flex min-h-screen w-full bg-gray-100">

<AppSidebar/>

<SidebarInset className="flex flex-col">

{/* HEADER */}
<header className="h-14 flex items-center justify-between px-6 bg-white border-b">

<div className="flex items-center gap-3">
<SidebarTrigger/>
<h1 className="font-bold text-indigo-600 flex items-center gap-2">
<Palette size={18}/> Art Studio
</h1>
</div>

<div className="flex gap-2">
<Button onClick={()=>canvasRef.current?.download()}>
<Download size={16}/>
</Button>

<Button onClick={handleSave}>
{isSaving ? <Loader2 className="animate-spin"/> : <Save size={16}/>}
</Button>
</div>

</header>

{/* TOOLBAR */}
<div className="flex justify-center py-3 bg-white border-b">

<div className="flex items-center gap-2 px-4 py-2 rounded-lg border bg-white shadow-sm">

<button title="Select" onClick={()=>setTool("select")} className="p-2 hover:bg-gray-100 rounded">
<MousePointer2 size={16}/>
</button>

<button title="Text" onClick={()=>setTool("text")} className="p-2 hover:bg-gray-100 rounded">
<Type size={16}/>
</button>

<div className="w-px h-6 bg-gray-300"/>

<button title="Bold" onClick={()=>setBold(!bold)} className="p-2 hover:bg-gray-100 rounded">
<Bold size={16}/>
</button>

<button title="Italic" onClick={()=>setItalic(!italic)} className="p-2 hover:bg-gray-100 rounded">
<Italic size={16}/>
</button>

<button title="Left" onClick={()=>setAlign("left")} className="p-2 hover:bg-gray-100 rounded">
<AlignLeft size={16}/>
</button>

<button title="Center" onClick={()=>setAlign("center")} className="p-2 hover:bg-gray-100 rounded">
<AlignCenter size={16}/>
</button>

<button title="Right" onClick={()=>setAlign("right")} className="p-2 hover:bg-gray-100 rounded">
<AlignRight size={16}/>
</button>

<div className="w-px h-6 bg-gray-300"/>

<input type="color" value={color} onChange={(e)=>setColor(e.target.value)} />

<div className="w-px h-6 bg-gray-300"/>

<button onClick={()=>setZoom(z=>z+10)}><ZoomIn size={16}/></button>
<button onClick={()=>setZoom(z=>z-10)}><ZoomOut size={16}/></button>

<button onClick={()=>setShowGrid(!showGrid)}><Grid size={16}/></button>
<button onClick={()=>canvasRef.current?.clear()}><Trash2 size={16}/></button>

</div>

</div>

{/* MAIN LAYOUT */}
<div className="flex flex-1">

{/* CANVAS */}
<main className="flex-1 flex justify-center items-center">

<div
style={{ transform:`scale(${zoom/100})` }}
className="relative bg-white shadow rounded-lg border w-[900px] h-[600px]"
>

{showGrid && (
<div className="absolute inset-0 opacity-10 pointer-events-none"
style={{
backgroundImage:"radial-gradient(#000 1px, transparent 1px)",
backgroundSize:"20px 20px"
}}/>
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

</div>

</main>

{/* RIGHT PANEL */}
<div className="w-72 bg-white border-l p-4 space-y-4">

<div>
<h2 className="font-semibold mb-2">AI Suggestions</h2>
<ArtChallenge onApplyPalette={(c)=>setColor(c[0])}/>
</div>

<div>
<h2 className="font-semibold mb-2">Stickers</h2>
<StickerPanel onSelectSticker={(s)=>canvasRef.current?.addSticker(s)}/>
</div>

</div>

</div>

{/* SMALL OWL (NON-BLOCKING) */}
<div className="fixed bottom-4 right-4 w-20 opacity-80">
<MascotCharacter
state="thinking"
message=""
size="sm"
/>
</div>

</SidebarInset>

</div>

</SidebarProvider>

)
}