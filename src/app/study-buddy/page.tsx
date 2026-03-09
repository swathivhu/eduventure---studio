"use client"

import React, { useState, useRef, useEffect } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Send, Bot, User, Sparkles, Loader2, BrainCircuit, MessageCircle, HelpCircle, Zap } from "lucide-react"

type Message = {
  role: 'bot' | 'user'
  content: string
}

export default function StudyBuddy() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', content: "Hi! I'm EduVenture AI, your personal study buddy. 🚀\n\nI'm here to help you understand your lessons better. Instead of just giving answers, I'll guide you step-by-step. Stuck on something? Let's figure it out together!" }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]')
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight
      }
    }
  }, [messages, isLoading])

  const handleSendMessage = async (textOverride?: string) => {
    const textToSend = textOverride || input.trim()
    if (!textToSend || isLoading) return

    setInput('')
    const newUserMessage: Message = { role: 'user', content: textToSend }
    setMessages(prev => [...prev, newUserMessage])
    setIsLoading(true)

    try {
      // Create a simplified history for the AI
      const history = messages.map(m => ({
        role: m.role === 'bot' ? 'model' : 'user',
        content: m.content
      }))

      // Call our secure API route
      const response = await fetch('/api/ai-agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToSend, history })
      })

      if (!response.ok) throw new Error('Failed to fetch AI response')

      const data = await response.json()
      setMessages(prev => [...prev, { role: 'bot', content: data.explanation }])
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', content: "Oops! My brain hit a little snag. Could you try asking that again?" }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <AppSidebar />
        <SidebarInset className="flex flex-col">
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <h1 className="text-xl font-bold text-primary flex items-center gap-2">
                <Bot className="h-6 w-6" /> EduVenture AI Study Buddy
              </h1>
            </div>
          </header>

          <main className="flex-1 p-4 md:p-6 overflow-hidden flex flex-col max-w-5xl mx-auto w-full">
            <div className="mb-6 text-center space-y-2">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 px-4 py-1 rounded-full text-xs font-bold animate-pulse">
                Mission: Knowledge Discovery 🤖
              </Badge>
              <h2 className="text-3xl font-black text-foreground">Ask anything and let's explore together!</h2>
            </div>

            <Card className="flex-1 flex flex-col border-none shadow-2xl overflow-hidden rounded-[2.5rem] bg-white/90 backdrop-blur-lg border-4 border-white">
              <CardHeader className="bg-gradient-to-r from-primary to-accent text-white py-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
                      <BrainCircuit className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-black">EduVenture AI Agent</CardTitle>
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 bg-green-400 rounded-full animate-ping" />
                        <p className="text-xs font-bold opacity-80 uppercase tracking-widest">Active Tutoring Mode</p>
                      </div>
                    </div>
                  </div>
                  <div className="hidden sm:flex items-center gap-2 text-white/80 text-xs font-bold bg-black/10 px-3 py-1 rounded-full">
                    <Zap className="h-3 w-3 fill-white" /> AI Powered
                  </div>
                </div>
              </CardHeader>
              
              <ScrollArea className="flex-1 p-6 md:p-8" ref={scrollRef}>
                <div className="space-y-8">
                  {messages.map((msg, i) => (
                    <div key={i} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} animate-in fade-in slide-in-from-bottom-2 duration-500`}>
                      <Avatar className={`h-12 w-12 border-2 shadow-sm ${msg.role === 'user' ? 'border-accent' : 'border-primary'}`}>
                        {msg.role === 'bot' ? (
                          <>
                            <AvatarImage src="https://picsum.photos/seed/bot-ai/100/100" />
                            <AvatarFallback className="bg-primary text-white"><Bot className="h-6 w-6" /></AvatarFallback>
                          </>
                        ) : (
                          <>
                            <AvatarImage src="https://picsum.photos/seed/student-1/100/100" />
                            <AvatarFallback className="bg-accent text-white"><User className="h-6 w-6" /></AvatarFallback>
                          </>
                        )}
                      </Avatar>
                      <div className={`max-w-[85%] sm:max-w-[75%] rounded-[1.5rem] p-5 shadow-sm transition-all hover:shadow-md ${
                        msg.role === 'user' 
                          ? 'bg-primary text-white rounded-tr-none' 
                          : 'bg-muted/50 text-foreground rounded-tl-none border border-muted'
                      }`}>
                        <p className="text-[15px] leading-relaxed whitespace-pre-wrap font-medium">{msg.content}</p>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex gap-4 animate-in fade-in">
                      <Avatar className="h-12 w-12 border-2 border-primary shadow-sm">
                        <AvatarImage src="https://picsum.photos/seed/bot-ai/100/100" />
                        <AvatarFallback className="bg-primary text-white"><Bot /></AvatarFallback>
                      </Avatar>
                      <div className="bg-muted/50 rounded-[1.5rem] p-5 rounded-tl-none flex items-center gap-3 border border-muted shadow-sm">
                        <div className="flex gap-1">
                          <span className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]" />
                          <span className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]" />
                          <span className="h-2 w-2 bg-primary rounded-full animate-bounce" />
                        </div>
                        <span className="text-sm text-muted-foreground font-bold italic">Analyzing concept...</span>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>

              <CardFooter className="p-6 border-t bg-white">
                <form 
                  onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
                  className="flex w-full items-center gap-3"
                >
                  <div className="relative flex-1">
                    <Input 
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Why do stars twinkle?" 
                      className="w-full h-14 rounded-2xl border-2 border-muted focus-visible:ring-primary focus-visible:border-primary pl-12 pr-4 text-lg font-medium"
                      disabled={isLoading}
                    />
                    <MessageCircle className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  </div>
                  <Button 
                    type="submit" 
                    disabled={!input.trim() || isLoading}
                    className="h-14 w-14 rounded-2xl bg-primary hover:bg-primary/90 p-0 shadow-lg shadow-primary/20 transition-transform active:scale-95"
                  >
                    {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : <Send className="h-6 w-6" />}
                  </Button>
                </form>
              </CardFooter>
            </Card>
            
            <div className="mt-6 flex gap-3 flex-wrap justify-center">
              {[
                { label: "Give me a Science quiz", icon: "🧪" },
                { label: "Explain fractions", icon: "🔢" },
                { label: "I don't understand photosynthesis", icon: "🌱" },
                { label: "How do magnets work?", icon: "🧲" }
              ].map((item) => (
                <button 
                  key={item.label}
                  onClick={() => handleSendMessage(item.label)}
                  disabled={isLoading}
                  className="px-6 py-3 bg-white text-sm font-black text-primary rounded-2xl border-2 border-primary/10 hover:border-primary hover:bg-primary/5 transition-all shadow-sm hover:shadow-md flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>{item.icon}</span> {item.label}
                </button>
              ))}
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
