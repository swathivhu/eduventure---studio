
"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import { 
  createUserWithEmailAndPassword
} from "firebase/auth"
import { useAuth } from "@/firebase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Sparkles, Mail, Lock, ArrowRight, Loader2 } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

export default function SignupPage() {
  const auth = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!auth) return
    setIsLoading(true)
    try {
      await createUserWithEmailAndPassword(auth, email, password)
      router.push("/onboarding")
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Signup Failed",
        description: error.message || "Something went wrong. Try a different email!",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#E8F1F8] flex items-center justify-center p-6">
      <div className="max-w-md w-full space-y-8 animate-in fade-in zoom-in-95 duration-700">
        <div className="text-center space-y-4">
          <div className="h-20 w-20 bg-white rounded-[2rem] flex items-center justify-center mx-auto shadow-2xl">
            <Sparkles className="h-10 w-10 text-secondary" />
          </div>
          <h1 className="text-4xl font-black text-primary tracking-tighter">Join the Quest</h1>
          <p className="text-muted-foreground font-bold italic">Begin your journey into the knowledge nebula!</p>
        </div>

        <Card className="rounded-[3rem] border-none shadow-2xl overflow-hidden bg-white/95 backdrop-blur-sm p-8">
          <CardHeader className="text-center p-0 mb-8">
            <CardTitle className="text-2xl font-black">Create Explorer ID</CardTitle>
            <CardDescription className="font-bold text-muted-foreground">Fast, fun, and free forever.</CardDescription>
          </CardHeader>

          <CardContent className="p-0 space-y-6">
            <form onSubmit={handleEmailSignup} className="space-y-4">
              <div className="space-y-2">
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input 
                    type="email"
                    placeholder="explorer@galaxy.com"
                    className="h-14 rounded-2xl pl-12 border-2 focus-visible:ring-primary font-medium"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input 
                    type="password"
                    placeholder="Create a strong password"
                    className="h-14 rounded-2xl pl-12 border-2 focus-visible:ring-primary font-medium"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
              <Button 
                type="submit" 
                className="w-full h-14 rounded-2xl text-lg font-black shadow-xl shadow-secondary/20 gap-2 bg-secondary hover:bg-secondary/90 text-white"
                disabled={isLoading}
              >
                {isLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : <>Start Adventure <ArrowRight className="h-5 w-5" /></>}
              </Button>
            </form>
          </CardContent>

          <CardFooter className="justify-center mt-8 p-0">
            <p className="text-sm font-bold text-muted-foreground">
              Already have an ID? <Link href="/login" className="text-primary hover:underline">Sign in here!</Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
