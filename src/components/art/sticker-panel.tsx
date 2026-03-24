"use client"

const STICKERS = [
"https://cdn-icons-png.flaticon.com/512/616/616408.png",
"https://cdn-icons-png.flaticon.com/512/742/742751.png",
"https://cdn-icons-png.flaticon.com/512/616/616490.png",
"https://cdn-icons-png.flaticon.com/512/833/833472.png",
"https://cdn-icons-png.flaticon.com/512/616/616494.png"
]

export function StickerPanel({onSelectSticker}:{onSelectSticker:(src:string)=>void}){

return(

<div className="grid grid-cols-3 gap-3 p-4">

{STICKERS.map((s)=>(
<img
key={s}
src={s}
className="h-16 cursor-pointer hover:scale-110 transition"
onClick={()=>onSelectSticker(s)}
/>
))}

</div>

)

}