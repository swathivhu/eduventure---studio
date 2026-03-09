"use client"

import React, { useRef, useEffect, useState, forwardRef, useImperativeHandle } from "react"
import { cn } from "@/lib/utils"

interface CanvasBoardProps {
  tool: 'pencil' | 'brush' | 'eraser' | 'rect' | 'circle' | 'star' | 'triangle' | 'stamp' | 'line' | 'fill' | 'text'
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
  applySnapshot: (dataUrl: string) => void
  getSnapshot: () => string | null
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
  const contextRef = useRef<CanvasRenderingContext2D | null>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [startPos, setStartPos] = useState({ x: 0, y: 0 })

  useImperativeHandle(ref, () => ({
    clear: () => {
      const canvas = canvasRef.current
      const ctx = contextRef.current
      if (canvas && ctx) {
        ctx.fillStyle = "white"
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        onSaveHistory(canvas.toDataURL())
      }
    },
    download: () => {
      const canvas = canvasRef.current
      if (canvas) {
        const link = document.createElement('a')
        link.download = 'eduventure-masterpiece.png'
        link.href = canvas.toDataURL()
        link.click()
      }
    },
    applyTemplate: (imgUrl: string) => {
      const canvas = canvasRef.current
      const ctx = contextRef.current
      if (canvas && ctx) {
        const img = new Image()
        img.crossOrigin = "anonymous"
        img.onload = () => {
          ctx.fillStyle = "white"
          ctx.fillRect(0, 0, canvas.width, canvas.height)
          const scale = Math.min(canvas.width / img.width, canvas.height / img.height)
          const x = (canvas.width / 2) - (img.width / 2) * scale
          const y = (canvas.height / 2) - (img.height / 2) * scale
          ctx.drawImage(img, x / 2, y / 2, (img.width * scale) / 2, (img.height * scale) / 2)
          onSaveHistory(canvas.toDataURL())
        }
        img.src = imgUrl
      }
    },
    applySnapshot: (dataUrl: string) => {
      const canvas = canvasRef.current
      const ctx = contextRef.current
      if (canvas && ctx) {
        const img = new Image()
        img.onload = () => {
          ctx.clearRect(0, 0, canvas.width, canvas.height)
          ctx.drawImage(img, 0, 0, canvas.width / 2, canvas.height / 2)
        }
        img.src = dataUrl
      }
    },
    getSnapshot: () => canvasRef.current?.toDataURL() || null
  }))

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const initCanvas = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * 2
      canvas.height = rect.height * 2
      
      const context = canvas.getContext("2d")
      if (!context) return
      context.scale(2, 2)
      context.lineCap = "round"
      context.lineJoin = "round"
      contextRef.current = context

      context.fillStyle = "white"
      context.fillRect(0, 0, canvas.width, canvas.height)
    }

    initCanvas()
    // handle window resize but avoid clearing canvas if possible
    // Note: in a real app we'd save the content to a buffer before resize
  }, [])

  const getCoordinates = (event: any) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    const clientX = event.touches ? event.touches[0].clientX : event.clientX
    const clientY = event.touches ? event.touches[0].clientY : event.clientY
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    }
  }

  const startDrawing = (event: React.MouseEvent | React.TouchEvent) => {
    const { x, y } = getCoordinates(event.nativeEvent)
    setStartPos({ x, y })
    
    if (['pencil', 'brush', 'eraser'].includes(tool)) {
      contextRef.current?.beginPath()
      contextRef.current?.moveTo(x, y)
      setIsDrawing(true)
    } else if (tool === 'stamp' && stampEmoji) {
      drawStamp(x, y)
    } else if (['rect', 'circle', 'star', 'triangle', 'line'].includes(tool)) {
      setIsDrawing(true)
    }
  }

  const draw = (event: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return
    const { x, y } = getCoordinates(event.nativeEvent)
    const ctx = contextRef.current
    if (!ctx) return

    if (['pencil', 'brush', 'eraser'].includes(tool)) {
      ctx.strokeStyle = tool === 'eraser' ? '#ffffff' : color
      ctx.lineWidth = tool === 'pencil' ? Math.max(1, size / 3) : size
      ctx.lineTo(x, y)
      ctx.stroke()
    }
  }

  const endDrawing = (event: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return
    
    const { x, y } = getCoordinates(event.nativeEvent)
    const ctx = contextRef.current
    if (ctx) {
      if (tool === 'rect') drawRect(startPos.x, startPos.y, x, y)
      else if (tool === 'circle') drawCircle(startPos.x, startPos.y, x, y)
      else if (tool === 'star') drawStar(x, y, size * 2, size, 5)
      else if (tool === 'triangle') drawTriangle(startPos.x, startPos.y, x, y)
      else if (tool === 'line') drawLine(startPos.x, startPos.y, x, y)
      
      ctx.closePath()
      if (['pencil', 'brush', 'eraser', 'rect', 'circle', 'star', 'triangle', 'line'].includes(tool)) {
        onSaveHistory(canvasRef.current?.toDataURL() || "")
      }
    }
    setIsDrawing(false)
  }

  const drawLine = (x1: number, y1: number, x2: number, y2: number) => {
    const ctx = contextRef.current
    if (!ctx) return
    ctx.beginPath()
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2)
    ctx.strokeStyle = color
    ctx.lineWidth = size
    ctx.stroke()
  }

  const drawRect = (x1: number, y1: number, x2: number, y2: number) => {
    const ctx = contextRef.current
    if (!ctx) return
    ctx.strokeStyle = color
    ctx.lineWidth = size
    ctx.strokeRect(x1, y1, x2 - x1, y2 - y1)
  }

  const drawCircle = (x1: number, y1: number, x2: number, y2: number) => {
    const ctx = contextRef.current
    if (!ctx) return
    const radius = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2))
    ctx.beginPath()
    ctx.arc(x1, y1, radius, 0, 2 * Math.PI)
    ctx.strokeStyle = color
    ctx.lineWidth = size
    ctx.stroke()
  }

  const drawTriangle = (x1: number, y1: number, x2: number, y2: number) => {
    const ctx = contextRef.current
    if (!ctx) return
    ctx.beginPath()
    ctx.moveTo(x1 + (x2 - x1) / 2, y1)
    ctx.lineTo(x1, y2)
    ctx.lineTo(x2, y2)
    ctx.closePath()
    ctx.strokeStyle = color
    ctx.lineWidth = size
    ctx.stroke()
  }

  const drawStar = (cx: number, cy: number, outerRadius: number, innerRadius: number, points: number) => {
    const ctx = contextRef.current
    if (!ctx) return
    let rot = Math.PI / 2 * 3
    let x = cx
    let y = cy
    let step = Math.PI / points

    ctx.beginPath()
    ctx.moveTo(cx, cy - outerRadius)
    for (let i = 0; i < points; i++) {
      x = cx + Math.cos(rot) * outerRadius
      y = cy + Math.sin(rot) * outerRadius
      ctx.lineTo(x, y)
      rot += step

      x = cx + Math.cos(rot) * innerRadius
      y = cy + Math.sin(rot) * innerRadius
      ctx.lineTo(x, y)
      rot += step
    }
    ctx.lineTo(cx, cy - outerRadius)
    ctx.closePath()
    ctx.strokeStyle = color
    ctx.lineWidth = size
    ctx.stroke()
  }

  const drawStamp = (x: number, y: number) => {
    const ctx = contextRef.current
    if (!ctx || !stampEmoji) return
    ctx.font = `${size * 5}px serif`
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText(stampEmoji, x, y)
    onSaveHistory(canvasRef.current?.toDataURL() || "")
  }

  return (
    <canvas
      ref={canvasRef}
      onMouseDown={startDrawing}
      onMouseMove={draw}
      onMouseUp={endDrawing}
      onMouseLeave={() => setIsDrawing(false)}
      onTouchStart={startDrawing}
      onTouchMove={draw}
      onTouchEnd={endDrawing}
      className={cn("w-full h-full touch-none relative z-10", className)}
    />
  )
})

CanvasBoard.displayName = "CanvasBoard"
