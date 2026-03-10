
"use client"

import React, { useRef, useEffect, useState, forwardRef, useImperativeHandle, useCallback } from "react"
import { cn } from "@/lib/utils"

export type ObjectType = 'rect' | 'circle' | 'star' | 'triangle' | 'text' | 'line' | 'arrow' | 'diamond' | 'path'

export interface CanvasObject {
  id: string
  type: ObjectType
  x: number
  y: number
  width: number
  height: number
  color: string
  size: number // stroke width or font size
  rotation: number
  text?: string
  opacity: number
  points?: { x: number, y: number }[]
}

interface CanvasBoardProps {
  tool: string
  color: string
  size: number
  stampEmoji?: string
  className?: string
  onSaveHistory: (dataUrl: string) => void
}

export interface CanvasHandle {
  clear: () => void
  download: () => void
  applyTemplate: (imgUrl: string) => void
  getSnapshot: () => string | null
  undo: () => void
  redo: () => void
}

export const CanvasBoard = forwardRef<CanvasHandle, CanvasBoardProps>(({
  tool,
  color,
  size,
  stampEmoji,
  className,
  onSaveHistory
}, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [objects, setObjects] = useState<CanvasObject[]>([])
  const [history, setHistory] = useState<CanvasObject[][]>([[]])
  const [historyStep, setHistoryStep] = useState(0)
  
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [isDragging, setIsDrawing] = useState(false)
  const [dragMode, setDragMode] = useState<'create' | 'move' | 'resize' | 'rotate' | 'none'>('create')
  const [startPos, setStartPos] = useState({ x: 0, y: 0 })
  const [resizeHandle, setResizeHandle] = useState<string | null>(null)

  // --- Imperative API ---
  useImperativeHandle(ref, () => ({
    clear: () => {
      pushHistory([])
      setObjects([])
      setSelectedId(null)
    },
    download: () => {
      const canvas = canvasRef.current
      if (canvas) {
        const link = document.createElement('a')
        link.download = 'eduventure-creation.png'
        link.href = canvas.toDataURL()
        link.click()
      }
    },
    applyTemplate: (imgUrl: string) => {
      // Templates are treated as background objects or stickers
      const newObj: CanvasObject = {
        id: Math.random().toString(36).substr(2, 9),
        type: 'rect', // placeholder for image type in full impl
        x: 50, y: 50, width: 400, height: 300,
        color: 'transparent', size: 1, rotation: 0, opacity: 1
      }
      const next = [...objects, newObj]
      setObjects(next)
      pushHistory(next)
    },
    getSnapshot: () => canvasRef.current?.toDataURL() || null,
    undo: () => {
      if (historyStep > 0) {
        const prev = history[historyStep - 1]
        setObjects(prev)
        setHistoryStep(historyStep - 1)
      }
    },
    redo: () => {
      if (historyStep < history.length - 1) {
        const next = history[historyStep + 1]
        setObjects(next)
        setHistoryStep(historyStep + 1)
      }
    }
  }))

  const pushHistory = (newObjects: CanvasObject[]) => {
    const newHistory = history.slice(0, historyStep + 1)
    newHistory.push([...newObjects])
    setHistory(newHistory)
    setHistoryStep(newHistory.length - 1)
  }

  // --- Rendering ---
  const drawObject = useCallback((ctx: CanvasRenderingContext2D, obj: CanvasObject, isSelected: boolean) => {
    ctx.save()
    ctx.translate(obj.x + obj.width / 2, obj.y + obj.height / 2)
    ctx.rotate((obj.rotation * Math.PI) / 180)
    ctx.translate(-(obj.x + obj.width / 2), -(obj.y + obj.height / 2))
    ctx.globalAlpha = obj.opacity
    ctx.strokeStyle = obj.color
    ctx.fillStyle = obj.color
    ctx.lineWidth = obj.size

    const { x, y, width, height } = obj

    switch (obj.type) {
      case 'rect':
        ctx.strokeRect(x, y, width, height)
        break
      case 'circle':
        ctx.beginPath()
        ctx.ellipse(x + width / 2, y + height / 2, Math.abs(width / 2), Math.abs(height / 2), 0, 0, Math.PI * 2)
        ctx.stroke()
        break
      case 'diamond':
        ctx.beginPath()
        ctx.moveTo(x + width / 2, y)
        ctx.lineTo(x + width, y + height / 2)
        ctx.lineTo(x + width / 2, y + height)
        ctx.lineTo(x, y + height / 2)
        ctx.closePath()
        ctx.stroke()
        break
      case 'triangle':
        ctx.beginPath()
        ctx.moveTo(x + width / 2, y)
        ctx.lineTo(x, y + height)
        ctx.lineTo(x + width, y + height)
        ctx.closePath()
        ctx.stroke()
        break
      case 'text':
        ctx.font = `${obj.size * 5}px PT Sans, sans-serif`
        ctx.textBaseline = 'top'
        ctx.fillText(obj.text || 'Double click to edit', x, y)
        break
      case 'line':
      case 'arrow':
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x + width, y + height)
        ctx.stroke()
        if (obj.type === 'arrow') {
          // simple arrow head
          const angle = Math.atan2(height, width)
          ctx.translate(x + width, y + height)
          ctx.rotate(angle)
          ctx.beginPath()
          ctx.moveTo(0, 0)
          ctx.lineTo(-15, -10)
          ctx.lineTo(-15, 10)
          ctx.closePath()
          ctx.fill()
        }
        break
    }

    if (isSelected) {
      ctx.setLineDash([5, 5])
      ctx.strokeStyle = '#3b82f6'
      ctx.lineWidth = 2
      ctx.strokeRect(x - 5, y - 5, width + 10, height + 10)
      
      // Draw handles
      ctx.setLineDash([])
      ctx.fillStyle = 'white'
      ctx.strokeStyle = '#3b82f6'
      const handles = [
        { x: x - 5, y: y - 5 }, { x: x + width / 2, y: y - 5 }, { x: x + width + 5, y: y - 5 },
        { x: x - 5, y: y + height / 2 }, { x: x + width + 5, y: y + height / 2 },
        { x: x - 5, y: y + height + 5 }, { x: x + width / 2, y: y + height + 5 }, { x: x + width + 5, y: y + height + 5 }
      ]
      handles.forEach(h => {
        ctx.fillRect(h.x - 4, h.y - 4, 8, 8)
        ctx.strokeRect(h.x - 4, h.y - 4, 8, 8)
      })
    }

    ctx.restore()
  }, [])

  const render = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = 'white'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    objects.forEach(obj => drawObject(ctx, obj, obj.id === selectedId))
  }, [objects, selectedId, drawObject])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * 2
    canvas.height = rect.height * 2
    const ctx = canvas.getContext('2d')
    ctx?.scale(2, 2)
    render()
  }, [render])

  // --- Interaction Logic ---
  const getMousePos = (e: any) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const clientY = e.touches ? e.touches[0].clientY : e.clientY
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    }
  }

  const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    const pos = getMousePos(e)
    setStartPos(pos)
    setIsDrawing(true)

    // Check for handles or object selection
    const clickedObj = [...objects].reverse().find(obj => {
      return pos.x >= obj.x && pos.x <= obj.x + obj.width &&
             pos.y >= obj.y && pos.y <= obj.y + obj.height
    })

    if (tool === 'select') {
      if (clickedObj) {
        setSelectedId(clickedObj.id)
        setDragMode('move')
      } else {
        setSelectedId(null)
        setDragMode('none')
      }
    } else {
      // Create new object
      const newId = Math.random().toString(36).substr(2, 9)
      const newObj: CanvasObject = {
        id: newId,
        type: tool as any,
        x: pos.x,
        y: pos.y,
        width: 0,
        height: 0,
        color: color,
        size: size,
        rotation: 0,
        opacity: 1,
        text: tool === 'text' ? prompt('Enter your text:') || '' : undefined
      }
      
      setObjects([...objects, newObj])
      setSelectedId(newId)
      setDragMode('create')
    }
  }

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return
    const pos = getMousePos(e)
    const dx = pos.x - startPos.x
    const dy = pos.y - startPos.y

    const updatedObjects = objects.map(obj => {
      if (obj.id !== selectedId) return obj

      if (dragMode === 'create') {
        return { ...obj, width: dx, height: dy }
      } else if (dragMode === 'move') {
        return { ...obj, x: obj.x + (pos.x - startPos.x), y: obj.y + (pos.y - startPos.y) }
      }
      return obj
    })

    if (dragMode === 'move') setStartPos(pos)
    setObjects(updatedObjects)
  }

  const handleMouseUp = () => {
    if (isDragging) {
      pushHistory(objects)
    }
    setIsDrawing(false)
    setDragMode('none')
  }

  return (
    <canvas
      ref={canvasRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleMouseDown}
      onTouchMove={handleMouseMove}
      onTouchEnd={handleMouseUp}
      className={cn("w-full h-full touch-none cursor-crosshair", className)}
    />
  )
})

CanvasBoard.displayName = "CanvasBoard"
