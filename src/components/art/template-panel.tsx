"use client"

const TEMPLATES = [

{
title:"Solar System",
objects:[
{type:"text",text:"Sun",x:400,y:200,color:"#fbbf24"},
{type:"text",text:"Earth",x:500,y:200,color:"#3b82f6"}
]
},

{
title:"Water Cycle",
objects:[
{type:"text",text:"Evaporation",x:200,y:200},
{type:"text",text:"Condensation",x:400,y:150}
]
}

]

export function TemplatePanel({onLoadTemplate}:{onLoadTemplate:(data:any)=>void}){

return(

<div className="p-4 space-y-2">

{TEMPLATES.map((t)=>(
<button
key={t.title}
className="border p-2 rounded text-xs w-full"
onClick={()=>onLoadTemplate(t.objects)}
>
{t.title}
</button>
))}

</div>

)

}