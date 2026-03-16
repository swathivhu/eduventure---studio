
"use client"

import React, { useState, useRef } from "react"

import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

import {
Download,
Save,
Undo2,
Redo2,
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
Shapes,
Spline,
Presentation,
Layout,
Square,
Circle,
Triangle,
Diamond,
Star,
Minus,
ArrowRight,
Bold,
Italic,
AlignLeft,
AlignCenter,
AlignRight,
Layers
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

// State for project slides
const [slides, setSlides] = useState([{ id: 1, title: "Slide 1" }])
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

await addDoc(collection(db,"user_artworks"),{
userId:user.uid,
imageUrl:snapshot,
timestamp:serverTimestamp()
})

toast({
title:"Project Saved!",
description:"Artwork added to portfolio +50 XP"
})

}catch(err){

toast({
title:"Save Failed",
description:"Could not save artwork",
variant:"destructive"
})

}

setIsSaving(false)

}

const addSlide = () => {
  const newId = slides.length + 1
  setSlides([...slides, { id: newId, title: `Slide ${newId}` }])
  setActiveSlide(newId)
}

return(

<SidebarProvider>

<div className="flex min-h-screen w-full bg-slate-50">

<AppSidebar/>

<SidebarInset className="flex flex-col min-h-screen relative">

{/* HEADER */}

<header className="h-14 bg-white border-b flex items-center justify-between px-4 sticky top-0 z-20">

<div className="flex items-center gap-3">
<SidebarTrigger/>
<h1 className="font-black text-indigo-600 flex items-center gap-2">
<Palette className="h-4 w-4"/> Art Studio
</h1>
</div>

<div className="flex items-center gap-2">

<Button
variant="outline"
size="sm"
onClick={()=>canvasRef.current?.download()}
>
<Download className="h-4 w-4"/> Export
</Button>

<Button
size="sm"
onClick={handleSaveProject}
disabled={isSaving}
className="bg-indigo-600 text-white"
>
{isSaving ? <Loader2 className="animate-spin h-4 w-4"/> : <Save className="h-4 w-4"/>}
Save
</Button>

</div>

</header>

{/* TOOLBAR */}

<div className="bg-white border-b px-4 py-2 flex items-center gap-2 flex-wrap sticky top-14 z-20">

<Button
variant={tool==="select"?"secondary":"ghost"}
onClick={()=>setTool("select")}
size="sm"
>
<MousePointer2 className="h-4 w-4"/>
</Button>

<Button
variant={tool==="text"?"secondary":"ghost"}
onClick={()=>setTool("text")}
size="sm"
>
<Type className="h-4 w-4"/>
</Button>

<div className="h-6 w-px bg-slate-200 mx-1" />

{/* FONT */}

<DropdownMenu>

<DropdownMenuTrigger asChild>
<Button variant="outline" size="sm" className="h-8">{fontFamily}</Button>
</DropdownMenuTrigger>

<DropdownMenuContent>

{["Arial","Poppins","Roboto","Comic Sans MS"].map(f=>(
<DropdownMenuItem key={f} onClick={()=>setFontFamily(f)}>
{f}
</DropdownMenuItem>
))}

</DropdownMenuContent>

</DropdownMenu>

{/* FONT SIZE */}

<input
type="number"
value={fontSize}
onChange={(e)=>setFontSize(Number(e.target.value))}
className="w-14 h-8 border rounded px-1 text-sm font-medium"
/>

<div className="h-6 w-px bg-slate-200 mx-1" />

{/* BOLD */}

<Button
variant={bold?"secondary":"ghost"}
onClick={()=>setBold(!bold)}
size="sm"
>
<Bold className="h-4 w-4"/>
</Button>

{/* ITALIC */}

<Button
variant={italic?"secondary":"ghost"}
onClick={()=>setItalic(!italic)}
size="sm"
>
<Italic className="h-4 w-4"/>
</Button>

<div className="flex bg-slate-100 p-0.5 rounded-lg">
<Button variant={align==="left"?"secondary":"ghost"} size="sm" className="h-7 w-7 p-0" onClick={()=>setAlign("left")}><AlignLeft className="h-3 w-3"/></Button>
<Button variant={align==="center"?"secondary":"ghost"} size="sm" className="h-7 w-7 p-0" onClick={()=>setAlign("center")}><AlignCenter className="h-3 w-3"/></Button>
<Button variant={align==="right"?"secondary":"ghost"} size="sm" className="h-7 w-7 p-0" onClick={()=>setAlign("right")}><AlignRight className="h-3 w-3"/></Button>
</div>

<div className="h-6 w-px bg-slate-200 mx-1" />

{/* GRADIENT */}

<Button
variant={gradient?"secondary":"ghost"}
onClick={()=>setGradient(!gradient)}
size="sm"
>
<Sparkles className="h-4 w-4"/>
</Button>

{/* COLOR */}

<Popover>

<PopoverTrigger asChild>

<Button variant="outline" size="sm" className="h-8 w-8 p-0">
<div className="w-4 h-4 rounded-full" style={{background:color}}/>
</Button>

</PopoverTrigger>

<PopoverContent className="w-auto p-3">

<ColorPalette
currentColor={color}
onColorChange={setColor}
/>

</PopoverContent>

</Popover>

<div className="h-6 w-px bg-slate-200 mx-1" />

{/* ZOOM */}

<div className="flex items-center gap-1 bg-slate-50 rounded-lg p-0.5">
<Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={()=>setZoom(Math.max(25,zoom-10))}><ZoomOut className="h-3 w-3"/></Button>
<span className="text-[10px] font-black w-8 text-center">{zoom}%</span>
<Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={()=>setZoom(Math.min(200,zoom+10))}><ZoomIn className="h-3 w-3"/></Button>
</div>

<Button
variant={showGrid?"secondary":"ghost"}
onClick={()=>setShowGrid(!showGrid)}
size="sm"
>
<Grid className="h-4 w-4"/>
</Button>

<Button
variant="ghost"
onClick={()=>canvasRef.current?.clear()}
size="sm"
className="text-red-500 hover:text-red-600 hover:bg-red-50"
>
<Trash2 className="h-4 w-4"/>
</Button>

</div>

{/* SLIDE MANAGER PANEL */}
<div className="fixed left-20 top-40 z-30">
  <Card className="rounded-[2rem] border-none shadow-xl bg-white/90 backdrop-blur-md p-2 flex flex-col gap-2 border border-slate-100">
    <div className="p-2 flex flex-col gap-2 max-h-[400px] overflow-y-auto">
      {slides.map((slide, idx) => (
        <div 
          key={slide.id}
          onClick={() => setActiveSlide(slide.id)}
          className={cn(
            "w-16 h-12 rounded-lg border-2 flex items-center justify-center cursor-pointer transition-all text-[10px] font-black",
            activeSlide === slide.id ? "border-indigo-600 bg-indigo-50 text-indigo-600" : "border-slate-200 bg-white text-slate-400 hover:border-slate-300"
          )}
        >
          {idx + 1}
        </div>
      ))}
      <Button 
        variant="ghost" 
        size="icon" 
        className="w-16 h-10 rounded-lg bg-slate-50 hover:bg-slate-100"
        onClick={addSlide}
      >
        <Plus className="h-4 w-4 text-slate-400" />
      </Button>
    </div>
  </Card>
</div>

{/* CANVAS */}

<main className="flex-1 flex justify-center items-center p-6 overflow-auto">

<motion.div
key={activeSlide}
initial={{ opacity: 0, scale: 0.95 }}
animate={{ opacity: 1, scale: zoom/100 }}
className="bg-white shadow-2xl rounded-2xl border w-[1000px] h-[700px] relative shrink-0"
>

{showGrid && (
<div
className="absolute inset-0 opacity-[0.05] pointer-events-none"
style={{
backgroundImage:"radial-gradient(#000 1px, transparent 1px)",
backgroundSize:"24px 24px"
}}
/>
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

{/* ASSISTANT */}

<div className="fixed bottom-8 right-8 z-40">

<MascotCharacter
state="thinking"
message="Try adding styled text with the text tool! Each slide is a new discovery."
size="lg"
/>

</div>

{/* SIDE PANEL */}
<div className="fixed right-4 top-40 w-64 space-y-4 pointer-events-none">
  <div className="pointer-events-auto">
    <ArtChallenge onApplyPalette={(colors) => setColor(colors[0])} />
  </div>
</div>

</SidebarInset>

</div>

</SidebarProvider>

)

}
