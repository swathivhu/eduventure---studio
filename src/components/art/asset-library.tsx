"use client"

export function AssetLibrary({onUpload}:{onUpload:(src:string)=>void}){

const handleUpload=(e:any)=>{

const file=e.target.files[0]

const reader=new FileReader()

reader.onload=()=>{
onUpload(reader.result as string)
}

reader.readAsDataURL(file)

}

return(

<div className="p-4">

<input
type="file"
accept="image/*"
onChange={handleUpload}
/>

</div>

)

}