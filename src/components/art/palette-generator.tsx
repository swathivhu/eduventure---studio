export function generatePalette(){

    const palettes = [
    ["#6366f1","#06b6d4","#f59e0b"],
    ["#ef4444","#f97316","#facc15"],
    ["#22c55e","#16a34a","#4ade80"],
    ["#0ea5e9","#6366f1","#a855f7"]
    ]
    
    return palettes[Math.floor(Math.random()*palettes.length)]
    
    }
    

