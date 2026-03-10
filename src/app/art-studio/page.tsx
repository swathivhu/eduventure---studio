
"use client"

import React, { useState, useRef } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
  Sun,
  Contrast,
  FileText,
  Layout,
  Presentation,
  Plus,
  Trash,
  ChevronUp,
  ChevronDown,
  Pencil,
  Brush,
  Eraser,
  Square,
  Circle,
  Star,
  Triangle,
  Type,
  Paintbrush,
  Minus,
  Lightbulb,
  MousePointer2,
  ArrowRight,
  Diamond,
  Spline,
  Shapes,
  Layers,
  ChevronRight
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { CanvasBoard, type CanvasHandle } from "@/components/art/canvas-board"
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
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { 
  Tooltip, 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from "@/components/ui/tooltip"
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

const SHAPE_TOOLS = [
  { id: 'rect', icon: Square, label: 'Rectangle' },
  { id: 'circle', icon: Circle, label: 'Circle' },
  { id: 'triangle', icon: Triangle, label: 'Triangle' },
  { id: 'diamond', icon: Diamond, label: 'Diamond' },
  { id: 'star', icon: Star, label: 'Star' },
]

const CONNECTOR_TOOLS = [
  { id: 'line', icon: Minus, label: 'Line' },
  { id: 'arrow', icon: ArrowRight, label: 'Arrow' },
]

export default function CreativeWorkspace() {
  const { user } = useUser()
  const db = useFirestore()
  const { toast } = useToast()
  
  const [activeMode, setActiveMode] = useState('art')
  const [zoom, setZoom] = useState(100)
  const [showGrid, setShowGrid] = useState(true)
  
  const [tool, setTool] = useState<string>('select')
  const [color, setColor] = useState("#3b82f6")
  const [size, setSize] = useState(5)
  const [isSaving, setIsSaving] = useState(false)
  const canvasRef = useRef<CanvasHandle>(null)

  const [slides, setSlides] = useState([{ id: '1' }])
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)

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

  const ToolButton = ({ id, icon: Icon, label, group = false }: { id: string, icon: any, label: string, group?: boolean }) => (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant={tool === id ? "secondary" : "ghost"}
            size="icon"
            className={cn(
              "h-10 w-10 rounded-xl transition-all",
              tool === id ? "bg-indigo-100 text-indigo-600 shadow-sm" : "text-slate-500",
              group && "w-full justify-start px-3 gap-3"
            )}
            onClick={() => setTool(id)}
          >
            <Icon className="h-5 w-5" />
            {group && <span className="font-bold text-xs">{label}</span>}
          </Button>
        </TooltipTrigger>
        {!group && <TooltipContent side="bottom" className="bg-slate-900 text-white border-none font-black text-[10px] uppercase rounded-lg">
          {label}
        </TooltipContent>}
      </Tooltip>
    </TooltipProvider>
  )

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50">
        <AppSidebar />
        <SidebarInset className="flex flex-col min-h-screen">
          
          {/* Main Top Header - Compact */}
          <header className="h-14 bg-white border-b shadow-sm z-50 flex items-center justify-between px-4 sticky top-0 shrink-0">
            <div className="flex items-center gap-3">
              <SidebarTrigger />
              <div className="h-6 w-px bg-slate-200 mx-1" />
              <h1 className="font-black text-indigo-600 tracking-tight flex items-center gap-2 text-sm">
                <Palette className="h-4 w-4" /> Art Studio
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg mr-2">
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-md" onClick={() => canvasRef.current?.undo()}><Undo2 className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-md" onClick={() => canvasRef.current?.redo()}><Redo2 className="h-4 w-4" /></Button>
              </div>
              <Button variant="outline" size="sm" className="rounded-lg font-bold gap-2 px-3 h-8 text-xs" onClick={() => canvasRef.current?.download()}>
                <Download className="h-3.5 w-3.5" /> Export
              </Button>
              <Button size="sm" className="rounded-lg font-black bg-indigo-600 hover:bg-indigo-700 shadow-sm px-4 h-8 text-xs" onClick={handleSaveProject} disabled={isSaving}>
                {isSaving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />} Save Work
              </Button>
            </div>
          </header>

          {/* Optimized Toolbar - Compact & Icon Based */}
          <div className="bg-white border-b shadow-sm sticky top-14 z-40 px-4 py-1.5 shrink-0 flex items-center justify-center">
            <div className="flex items-center gap-2 max-w-full overflow-x-auto no-scrollbar">
              
              {/* Select & Text Tools */}
              <div className="flex items-center gap-1 pr-2 border-r">
                <ToolButton id="select" icon={MousePointer2} label="Selection" />
                <ToolButton id="text" icon={Type} label="Add Text" />
              </div>

              {/* Shapes Dropdown */}
              <div className="flex items-center gap-1 px-2 border-r">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant={SHAPE_TOOLS.some(s => s.id === tool) ? "secondary" : "ghost"} size="icon" className="h-10 w-10 rounded-xl">
                      <Shapes className="h-5 w-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-48 p-2 rounded-2xl border-none shadow-2xl">
                    {SHAPE_TOOLS.map(s => (
                      <DropdownMenuItem key={s.id} onClick={() => setTool(s.id)} className="rounded-xl cursor-pointer">
                        <ToolButton id={s.id} icon={s.icon} label={s.label} group />
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* Quick Connectors */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant={CONNECTOR_TOOLS.some(s => s.id === tool) ? "secondary" : "ghost"} size="icon" className="h-10 w-10 rounded-xl">
                      <Spline className="h-5 w-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-48 p-2 rounded-2xl border-none shadow-2xl">
                    {CONNECTOR_TOOLS.map(s => (
                      <DropdownMenuItem key={s.id} onClick={() => setTool(s.id)} className="rounded-xl cursor-pointer">
                        <ToolButton id={s.id} icon={s.icon} label={s.label} group />
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Color & Size Contextual */}
              <div className="flex items-center gap-1 px-2 border-r">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl">
                      <div className="h-6 w-6 rounded-full border-2 border-white shadow-sm" style={{ backgroundColor: color }} />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80 p-4 rounded-3xl border-none shadow-2xl bg-white/95 backdrop-blur-xl" side="bottom">
                    <ColorPalette currentColor={color} currentSize={size} onColorChange={setColor} onSizeChange={setSize} />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Resource Modules - Floating */}
              <div className="flex items-center gap-1 px-2 border-r">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-indigo-600 bg-indigo-50">
                      <Sparkles className="h-5 w-5" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[320px] p-0 rounded-[2rem] border-none shadow-2xl" side="bottom">
                    <ArtChallenge onApplyPalette={(colors) => setColor(colors[0])} />
                  </PopoverContent>
                </Popover>

                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-emerald-600 bg-emerald-50">
                      <LayoutTemplate className="h-5 w-5" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-64 p-4 rounded-3xl border-none shadow-2xl bg-white" side="bottom">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">Blueprints</h4>
                    <div className="space-y-2">
                      {['Solar System', 'Human Cell', 'Water Cycle', 'Rainforest'].map(t => (
                        <Button key={t} variant="outline" className="w-full justify-start rounded-xl font-bold h-10 gap-2 border-emerald-50 hover:bg-emerald-50 text-xs">
                          <ImageIcon className="h-3.5 w-3.5 text-emerald-400" /> {t}
                        </Button>
                      ))}
                    </div>
                  </PopoverContent>
                </Popover>

                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-orange-600 bg-orange-50">
                      <StampIcon className="h-5 w-5" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-64 p-0 rounded-3xl border-none shadow-2xl" side="bottom">
                    <StickerPanel onSelectSticker={(s) => console.log("Sticker selected", s)} />
                  </PopoverContent>
                </Popover>

                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-blue-600 bg-blue-50">
                      <Library className="h-5 w-5" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-64 p-6 rounded-3xl border-none shadow-2xl" side="bottom">
                    <div className="text-center space-y-3">
                      <div className="h-12 w-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto">
                        <Plus className="h-6 w-6 text-blue-300" />
                      </div>
                      <p className="text-xs font-bold text-slate-400">Click to upload assets</p>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>

              {/* Mode Selectors */}
              <div className="flex items-center gap-1 px-2 border-r">
                {[
                  { id: 'art', label: 'Art', icon: Palette },
                  { id: 'presentation', label: 'Slides', icon: Presentation },
                  { id: 'worksheet', label: 'Doc', icon: Layout },
                ].map((mode) => (
                  <Button
                    key={mode.id}
                    variant={activeMode === mode.id ? "secondary" : "ghost"}
                    size="sm"
                    className={cn(
                      "rounded-lg px-3 h-9 font-bold text-xs gap-2 transition-all",
                      activeMode === mode.id ? "bg-slate-100 shadow-sm text-indigo-600" : "text-slate-500"
                    )}
                    onClick={() => setActiveMode(mode.id)}
                  >
                    <mode.icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{mode.label}</span>
                  </Button>
                ))}
              </div>

              {/* View Controls */}
              <div className="flex items-center gap-1 pl-2">
                <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => setZoom(Math.max(25, zoom - 10))}><ZoomOut className="h-4 w-4" /></Button>
                <span className="text-[10px] font-black w-8 text-center text-slate-400">{zoom}%</span>
                <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => setZoom(Math.min(200, zoom + 10))}><ZoomIn className="h-4 w-4" /></Button>
                <Button variant={showGrid ? "secondary" : "ghost"} size="icon" className="h-9 w-9 rounded-lg ml-1" onClick={() => setShowGrid(!showGrid)}><Grid className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg text-red-400 hover:bg-red-50" onClick={() => canvasRef.current?.clear()}><Trash2 className="h-4 w-4" /></Button>
              </div>
            </div>
          </div>

          {/* Maximized Canvas Workspace */}
          <main className="flex-1 w-full bg-slate-50 p-4 md:p-8 flex flex-col items-center overflow-y-auto">
            
            {/* Top Insight Prompt (if needed) */}
            <AnimatePresence>
              {activeMode === 'art' && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 flex items-center gap-3 bg-white/80 backdrop-blur-md px-6 py-2 rounded-full border shadow-sm border-indigo-50"
                >
                  <Lightbulb className="h-4 w-4 text-indigo-500" />
                  <p className="text-xs font-bold text-slate-600">Tip: Use the <span className="text-indigo-600">Connector Tool</span> to map relationships between shapes!</p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="w-full max-w-[1400px] flex flex-col items-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: zoom / 100 }}
                className="w-full aspect-[4/3] relative bg-white rounded-[2rem] shadow-2xl border-[1px] border-slate-200 overflow-hidden"
              >
                {showGrid && (
                  <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
                )}
                
                <CanvasBoard 
                  ref={canvasRef}
                  tool={tool}
                  color={color}
                  size={size}
                  onSaveHistory={() => {}}
                />
              </motion.div>
              
              {/* Floating Slide Navigation - Only in Presentation Mode */}
              <AnimatePresence>
                {activeMode === 'presentation' && (
                  <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="fixed left-20 top-40 z-30"
                  >
                    <Card className="rounded-[2rem] border-none shadow-xl bg-white/90 backdrop-blur-md p-2 flex flex-col gap-2 border border-slate-100">
                      <div className="p-2 flex flex-col gap-2 max-h-[400px] overflow-y-auto">
                        {slides.map((slide, idx) => (
                          <div 
                            key={slide.id} 
                            className={cn(
                              "h-12 w-20 rounded-xl border-2 cursor-pointer flex items-center justify-center transition-all",
                              currentSlideIndex === idx ? "border-indigo-500 bg-indigo-50" : "border-slate-100 hover:border-slate-200"
                            )}
                            onClick={() => setCurrentSlideIndex(idx)}
                          >
                            <span className="text-[10px] font-black text-slate-400">{idx + 1}</span>
                          </div>
                        ))}
                        <Button variant="ghost" size="icon" className="h-12 w-20 rounded-xl border-2 border-dashed border-slate-200" onClick={() => setSlides([...slides, { id: Date.now().toString() }])}>
                          <Plus className="h-4 w-4 text-slate-400" />
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Minimal Status Hint */}
              <div className="mt-8 flex items-center justify-center gap-4 text-slate-400 font-bold italic text-xs">
                <MousePointer2 className="h-3.5 w-3.5" /> 
                {tool === 'select' ? 'Select objects to transform.' : `Creating with the ${tool} tool.`}
              </div>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
