"use client"

import React,{
useRef,
useState,
forwardRef,
useImperativeHandle
} from "react"

export interface CanvasHandle{
addSticker:(src:string)=>void
download:()=>void
clear:()=>void
getSnapshot:()=>string | null
undo:()=>void
redo:()=>void
}

interface CanvasProps{
tool:string
color:string
size:number
fontFamily?:string
fontSize?:number
bold?:boolean
italic?:boolean
align?:string
gradient?:boolean
}

interface CanvasObject{
id:string
type:"text" | "sticker"
x:number
y:number
text?:string
fontFamily?: string
fontSize?: number
bold?:boolean
italic?:boolean
color?:string
align?:string
gradient?:boolean
src?: string
}

export const CanvasBoard = forwardRef<CanvasHandle,CanvasProps>(
({
tool,
color,
fontFamily="Arial",
fontSize=24,
bold=false,
italic=false,
align="left",
gradient=false
},ref)=>{

const containerRef = useRef<HTMLDivElement>(null)

const [objects,setObjects] = useState<CanvasObject[]>([])
const [selected,setSelected] = useState<string | null>(null)

const [history,setHistory] = useState<CanvasObject[][]>([])
const [redoStack,setRedoStack] = useState<CanvasObject[][]>([])

const saveHistory=(state:CanvasObject[])=>{
setHistory(prev=>[...prev,JSON.parse(JSON.stringify(state))])
setRedoStack([])
}

const handleCanvasClick=(e:React.MouseEvent)=>{

if(tool!=="text") return

const rect=containerRef.current?.getBoundingClientRect()
if(!rect) return

const newText:CanvasObject={
id:Date.now().toString(),
type:"text",
x:e.clientX-rect.left,
y:e.clientY-rect.top,
text:"Double click to edit",
fontFamily,
fontSize,
bold,
italic,
color,
align,
gradient
}

saveHistory(objects)
setObjects(prev=>[...prev,newText])
}

/* ✅ ADD STICKER FUNCTION */
const addSticker = (src:string)=>{
const rect=containerRef.current?.getBoundingClientRect()
if(!rect) return

const sticker:CanvasObject={
id:Date.now().toString(),
type:"sticker",
x:rect.width/2-50,
y:rect.height/2-50,
src
}

saveHistory(objects)
setObjects(prev=>[...prev,sticker])
}

const updateObject=(id:string,updates:any)=>{
saveHistory(objects)
setObjects(prev=>
prev.map(obj=>
obj.id===id ? {...obj,...updates}:obj
)
)
}

const deleteObject=()=>{
if(!selected) return
saveHistory(objects)
setObjects(prev=>prev.filter(o=>o.id!==selected))
setSelected(null)
}

const duplicateObject=()=>{
if(!selected) return

const obj=objects.find(o=>o.id===selected)
if(!obj) return

const copy={
...obj,
id:Date.now().toString(),
x:obj.x+20,
y:obj.y+20
}

saveHistory(objects)
setObjects(prev=>[...prev,copy])
}

const undo=()=>{
if(history.length===0) return

const previous=history[history.length-1]
setRedoStack(prev=>[objects,...prev])
setObjects(previous)
setHistory(prev=>prev.slice(0,-1))
}

const redo=()=>{
if(redoStack.length===0) return

const next=redoStack[0]
setHistory(prev=>[...prev,objects])
setObjects(next)
setRedoStack(prev=>prev.slice(1))
}

const download=()=>{

const canvas=document.createElement("canvas")
canvas.width=1200
canvas.height=800

const ctx=canvas.getContext("2d")
if(!ctx) return

ctx.fillStyle="#fff"
ctx.fillRect(0,0,canvas.width,canvas.height)

objects.forEach(obj=>{

/* TEXT */
if(obj.type==="text"){

ctx.font=`${obj.bold?"bold":""} ${obj.fontSize || 24}px ${obj.fontFamily || "Arial"}`

if(obj.gradient){
const grad=ctx.createLinearGradient(0,0,200,0)
grad.addColorStop(0,"#6366f1")
grad.addColorStop(1,"#06b6d4")
ctx.fillStyle=grad as any
}else{
ctx.fillStyle=obj.color || "#000"
}

ctx.textAlign=(obj.align || "left") as CanvasTextAlign
ctx.fillText(obj.text || "",obj.x,obj.y)
}

/* STICKER */
if(obj.type==="sticker" && obj.src){
const img=new Image()
img.src=obj.src
ctx.drawImage(img,obj.x,obj.y,80,80)
}

})

const link=document.createElement("a")
link.download="artwork.png"
link.href=canvas.toDataURL()
link.click()
}

const clear=()=>{
saveHistory(objects)
setObjects([])
}

const getSnapshot=()=>{
return JSON.stringify(objects)
}

/* ✅ CONNECT EVERYTHING */
useImperativeHandle(ref,()=>({
download,
clear,
getSnapshot,
undo,
redo,
addSticker
}))

return(

<div
ref={containerRef}
onClick={handleCanvasClick}
className="absolute inset-0"
>

{objects.map(obj=>{

const isSelected=selected===obj.id

return(

<div
key={obj.id}
onClick={(e)=>{
e.stopPropagation()
setSelected(obj.id)
}}
draggable
onDragEnd={(e)=>{

const rect=containerRef.current?.getBoundingClientRect()
if(!rect) return

updateObject(obj.id,{
x:e.clientX-rect.left,
y:e.clientY-rect.top
})

}}
onDoubleClick={()=>{

if(obj.type==="text"){
const newText=prompt("Edit text",obj.text)
if(newText!==null){
updateObject(obj.id,{text:newText})
}
}

}}
style={{
position:"absolute",
left:obj.x,
top:obj.y,
cursor:"move",
border:isSelected?"1px dashed #6366f1":"none",
padding:"2px"
}}
>

{/* TEXT */}
{obj.type==="text" && (
<span
style={{
fontFamily:obj.fontFamily,
fontSize:obj.fontSize,
fontWeight:obj.bold?"bold":"normal",
fontStyle:obj.italic?"italic":"normal",
color:obj.gradient ? "transparent" : obj.color,
background:obj.gradient
? "linear-gradient(90deg,#6366f1,#06b6d4)"
: "none",
WebkitBackgroundClip:obj.gradient?"text":undefined
}}
>
{obj.text}
</span>
)}

{/* STICKER */}
{obj.type==="sticker" && obj.src && (
<img src={obj.src} className="w-20 h-20 object-contain"/>
)}

</div>

)

})}

{selected &&(

<div className="fixed bottom-10 left-1/2 -translate-x-1/2 flex gap-2 bg-white shadow-xl p-3 rounded-xl">

<button
className="text-xs bg-red-500 text-white px-3 py-1 rounded"
onClick={deleteObject}
>
Delete
</button>

<button
className="text-xs bg-indigo-500 text-white px-3 py-1 rounded"
onClick={duplicateObject}
>
Duplicate
</button>

</div>

)}

</div>

)

})