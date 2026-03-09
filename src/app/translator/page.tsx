"use client"

import React, { useState } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { 
  Languages, 
  Volume2, 
  Copy, 
  Sparkles, 
  Globe, 
  Loader2, 
  Check, 
  RefreshCw,
  ArrowRightLeft
} from "lucide-react"
import { translateText, type TranslateTextOutput } from "@/ai/flows/smart-translator-flow"
import { textToSpeech } from "@/ai/flows/text-to-speech-flow"
import { useToast } from "@/hooks/use-toast"

const languages = [
  { name: "Spanish", code: "es", flag: "🇪🇸" },
  { name: "French", code: "fr", flag: "🇫🇷" },
  { name: "German", code: "de", flag: "🇩🇪" },
  { name: "Japanese", code: "ja", flag: "🇯🇵" },
  { name: "Chinese", code: "zh", flag: "🇨🇳" },
  { name: "Korean", code: "ko", flag: "🇰🇷" },
  { name: "Italian", code: "it", flag: "🇮🇹" },
  { name: "Portuguese", code: "pt", flag: "🇵🇹" },
  { name: "Hindi", code: "hi", flag: "🇮🇳" },
  { name: "Arabic", code: "ar", flag: "🇸🇦" },
]

export default function SmartTranslator() {
  const [sourceText, setSourceText] = useState("")
  const [targetLang, setTargetLang] = useState("Spanish")
  const [isTranslating, setIsTranslating] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [result, setResult] = useState<TranslateTextOutput | null>(null)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const { toast } = useToast()

  const handleTranslate = async () => {
    if (!sourceText.trim()) return
    setIsTranslating(true)
    setResult(null)
    setAudioUrl(null)
    try {
      const response = await translateText({
        text: sourceText,
        targetLanguage: targetLang
      })
      setResult(response)
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Translation Error",
        description: "Oops! We couldn't translate your text right now."
      })
    } finally {
      setIsTranslating(false)
    }
  }

  const handlePlayAudio = async () => {
    if (!result?.translatedText || isPlaying) return
    
    if (audioUrl) {
      const audio = new Audio(audioUrl)
      audio.play()
      setIsPlaying(true)
      audio.onended = () => setIsPlaying(false)
      return
    }

    setIsPlaying(true)
    try {
      const response = await textToSpeech({ text: result.translatedText })
      setAudioUrl(response.audioDataUri)
      const audio = new Audio(response.audioDataUri)
      audio.play()
      audio.onended = () => setIsPlaying(false)
    } catch (error) {
      setIsPlaying(false)
      toast({
        variant: "destructive",
        title: "Audio Error",
        description: "We couldn't generate the voice reading."
      })
    }
  }

  const handleCopy = () => {
    if (!result?.translatedText) return
    navigator.clipboard.writeText(result.translatedText)
    toast({
      title: "Copied!",
      description: "Translation copied to clipboard."
    })
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-bold text-primary flex items-center gap-2">
                <Languages className="h-6 w-6" /> Smart Translator
              </h1>
            </div>
          </header>

          <main className="p-6 md:p-10 max-w-5xl mx-auto space-y-10">
            <div className="text-center space-y-4">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-none px-6 py-2 rounded-full font-black uppercase tracking-widest text-xs">
                Global Learning Tool
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black text-foreground font-headline tracking-tight">Learn in the language you love 🌍</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-medium">
                Translate your lessons, homework, or curious thoughts instantly with AI.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* Input Card */}
              <Card className="rounded-[2.5rem] border-none shadow-2xl overflow-hidden bg-white/80 backdrop-blur-sm">
                <CardHeader className="bg-primary text-white p-6">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-bold flex items-center gap-2">
                      <Globe className="h-5 w-5" /> Source Text
                    </CardTitle>
                    {sourceText && (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => setSourceText("")}
                        className="text-white hover:bg-white/20 h-8 rounded-lg"
                      >
                        Clear
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <Textarea 
                    placeholder="Type or paste your lesson content here..." 
                    className="min-h-[250px] rounded-2xl border-2 border-muted focus-visible:ring-primary text-lg resize-none p-6"
                    value={sourceText}
                    onChange={(e) => setSourceText(e.target.value)}
                  />
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1">
                      <Select value={targetLang} onValueChange={setTargetLang}>
                        <SelectTrigger className="h-12 rounded-xl border-2 font-bold">
                          <SelectValue placeholder="Target Language" />
                        </SelectTrigger>
                        <SelectContent>
                          {languages.map(lang => (
                            <SelectItem key={lang.code} value={lang.name} className="font-medium">
                              {lang.flag} {lang.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <Button 
                      onClick={handleTranslate}
                      disabled={isTranslating || !sourceText.trim()}
                      className="h-12 px-8 rounded-xl bg-primary hover:bg-primary/90 font-black gap-2 shadow-lg shadow-primary/20"
                    >
                      {isTranslating ? <Loader2 className="h-5 w-5 animate-spin" /> : <RefreshCw className="h-5 w-5" />}
                      Translate
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Output Card */}
              <Card className="rounded-[2.5rem] border-none shadow-2xl overflow-hidden bg-white/80 backdrop-blur-sm h-full min-h-[450px] flex flex-col">
                <CardHeader className="bg-accent text-white p-6 shrink-0">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-bold flex items-center gap-2">
                      <Sparkles className="h-5 w-5" /> Translation
                    </CardTitle>
                    {result && (
                      <Badge className="bg-white/20 text-white border-none font-bold uppercase tracking-tighter">
                        {result.detectedLanguage} <ArrowRightLeft className="h-3 w-3 inline mx-1" /> {targetLang}
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="p-6 flex-1 flex flex-col">
                  {result ? (
                    <div className="flex flex-col h-full space-y-6">
                      <div className="flex-1 p-6 bg-muted/30 rounded-3xl border-2 border-dashed border-accent/20">
                        <p className="text-lg leading-relaxed font-medium text-foreground">
                          {result.translatedText}
                        </p>
                      </div>
                      <div className="flex gap-4">
                        <Button 
                          onClick={handlePlayAudio}
                          disabled={isPlaying}
                          className="flex-1 h-14 rounded-2xl bg-accent hover:bg-accent/90 text-white font-bold gap-2 shadow-lg shadow-accent/20"
                        >
                          {isPlaying ? <Loader2 className="h-5 w-5 animate-spin" /> : <Volume2 className="h-5 w-5" />}
                          Listen to Voice
                        </Button>
                        <Button 
                          onClick={handleCopy}
                          variant="outline"
                          className="h-14 w-14 rounded-2xl border-2 border-muted hover:border-accent hover:text-accent p-0"
                        >
                          <Copy className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 text-muted-foreground opacity-50 p-12">
                      <div className="p-6 bg-muted rounded-full">
                        <Languages className="h-12 w-12" />
                      </div>
                      <p className="font-bold">Enter text and click translate to see the magic!</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Quick Tips */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "Vocabulary Hero", desc: "Translate key terms to build your personal dictionary.", icon: Globe, color: "text-blue-500 bg-blue-50" },
                { title: "Listen & Learn", desc: "Use the audio player to master correct pronunciation.", icon: Volume2, color: "text-purple-500 bg-purple-50" },
                { title: "Universal Scholar", desc: "Understand any global lesson content in seconds.", icon: Sparkles, color: "text-accent bg-accent/10" },
              ].map((tip, i) => (
                <div key={i} className="p-6 bg-white rounded-3xl shadow-sm border flex gap-4 items-start adventure-card-hover">
                  <div className={`p-3 rounded-xl ${tip.color}`}>
                    <tip.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-black text-sm mb-1">{tip.title}</h4>
                    <p className="text-xs text-muted-foreground font-medium leading-relaxed">{tip.desc}</p>
                  </div>
                </div>
              ))}
            </section>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
