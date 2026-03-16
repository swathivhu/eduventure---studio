"use client"

const STICKERS = [
"/stickers/planet.png",
"/stickers/dna.png",
"/stickers/tree.png",
"/stickers/book.png",
"/stickers/star.png"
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