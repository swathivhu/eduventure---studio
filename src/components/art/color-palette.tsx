"use client"

const COLORS = [
"#ef4444",
"#f97316",
"#facc15",
"#22c55e",
"#3b82f6",
"#6366f1",
"#a855f7",
"#ec4899"
]

export function ColorPalette({
currentColor,
onColorChange
}:{
currentColor:string
onColorChange:(color:string)=>void
}){

return(

<div className="grid grid-cols-4 gap-2">

{COLORS.map((c)=>(
<button
key={c}
className="h-8 w-8 rounded-full border"
style={{background:c}}
onClick={()=>onColorChange(c)}
/>
))}

</div>

)

}