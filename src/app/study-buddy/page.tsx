"use client"

import React, { useState, useRef, useEffect } from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Bot, User, Sparkles, Loader2, BrainCircuit } from "lucide-react"
import { aiStudyBuddyChat } from "@/ai/flows/ai-study-buddy-chat"

type Message = {
  role: 'bot' | 'user'
  content: string
}

export default function StudyBuddy() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', content: "Hi! I'm your AI Study Buddy. Stuck on a concept or need a quick explanation? Ask me anything!" }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return

    const userMsg = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMsg }])
    setIsLoading(true)

    try {
      const response = await aiStudyBuddyChat({ question: userMsg })
      setMessages(prev => [...prev, { role: 'bot', content: response.explanation }])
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
                <Bot className="h-6 w-6" /> AI Study Buddy
              </h1>
            </div>
          </header>

          <main className="flex-1 p-4 md:p-6 overflow-hidden flex flex-col max-w-4xl mx-auto w-full">
            <Card className="flex-1 flex flex-col border-none shadow-2xl overflow-hidden rounded-3xl bg-white/80 backdrop-blur-lg">
              <CardHeader className="bg-primary text-white py-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-xl">
                    <BrainCircuit className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Tutor AI</CardTitle>
                    <p className="text-xs opacity-70">Online & Ready to help!</p>
                  </div>
                </div>
              </CardHeader>
              
              <ScrollArea className="flex-1 p-6" ref={scrollRef}>
                <div className="space-y-6">
                  {messages.map((msg, i) => (
                    <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                      <Avatar className={`h-10 w-10 border-2 ${msg.role === 'user' ? 'border-accent' : 'border-primary'}`}>
                        {msg.role === 'bot' ? (
                          <>
                            <AvatarImage src="https://picsum.photos/seed/bot-ai/100/100" />
                            <AvatarFallback><Bot /></AvatarFallback>
                          </>
                        ) : (
                          <>
                            <AvatarImage src="https://picsum.photos/seed/student-1/100/100" />
                            <AvatarFallback><User /></AvatarFallback>
                          </>
                        )}
                      </Avatar>
                      <div className={`max-w-[80%] rounded-2xl p-4 shadow-sm ${
                        msg.role === 'user' 
                          ? 'bg-primary text-white rounded-tr-none' 
                          : 'bg-muted text-foreground rounded-tl-none'
                      }`}>
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex gap-3">
                      <Avatar className="h-10 w-10 border-2 border-primary">
                        <AvatarImage src="https://picsum.photos/seed/bot-ai/100/100" />
                        <AvatarFallback><Bot /></AvatarFallback>
                      </Avatar>
                      <div className="bg-muted rounded-2xl p-4 rounded-tl-none flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin text-primary" />
                        <span className="text-sm text-muted-foreground italic">Thinking...</span>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>

              <CardFooter className="p-4 border-t bg-white">
                <form 
                  onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
                  className="flex w-full items-center gap-2"
                >
                  <Input 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about gravity, history, or anything else..."
                    className="flex-1 h-12 rounded-xl border-2 focus-visible:ring-primary"
                  />
                  <Button 
                    type="submit" 
                    disabled={!input.trim() || isLoading}
                    className="h-12 w-12 rounded-xl bg-primary hover:bg-primary/90 p-0"
                  >
                    <Send className="h-5 w-5" />
                  </Button>
                </form>
              </CardFooter>
            </Card>
            
            <div className="mt-4 flex gap-2 flex-wrap justify-center">
              {["Explain quantum physics", "Who was Amelia Earhart?", "Math study tips"].map((prompt) => (
                <button 
                  key={prompt}
                  onClick={() => setInput(prompt)}
                  className="px-4 py-2 bg-white text-xs font-bold text-primary rounded-full border-2 border-primary/20 hover:border-primary transition-colors shadow-sm"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
