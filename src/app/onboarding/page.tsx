
"use client"

import React, { useState, useEffect, useMemo } from "react"
import { useRouter } from "next/navigation"
import { doc, setDoc } from "firebase/firestore"
import { useUser, useFirestore, useDoc } from "@/firebase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  Rocket, 
  Sparkles, 
  User, 
  Languages, 
  Calendar, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  Loader2
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { errorEmitter } from "@/firebase/error-emitter"
import { FirestorePermissionError, type SecurityRuleContext } from "@/firebase/errors"

const AVATARS = [
  "https://picsum.photos/seed/student-1/100/100",
  "https://picsum.photos/seed/student-2/100/100",
  "https://picsum.photos/seed/student-3/100/100",
  "https://picsum.photos/seed/student-4/100/100",
  "https://picsum.photos/seed/student-5/100/100",
  "https://picsum.photos/seed/student-6/100/100",
]

const LANGUAGES = ["English", "Spanish", "French", "German", "Japanese"]

export default function OnboardingPage() {
  const { user, loading: authLoading } = useUser()
  const db = useFirestore()
  const router = useRouter()
  const { toast } = useToast()

  const userRef = useMemo(() => user ? doc(db, "users", user.uid) : null, [user, db])
  const { data: profile, loading: profileLoading } = useDoc(userRef as any)

  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    language: "English",
    avatar: AVATARS[0]
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    // 1. Wait until Auth is settled
    if (authLoading) return

    // 2. If no user, send back to login
    if (!user) {
      router.push("/login")
      return
    }

    // 3. User exists, wait until Profile is fetched
    if (profileLoading) return

    // 4. If user already completed onboarding, skip to dashboard
    if (profile?.onboardingComplete === true) {
      router.push("/")
    }
  }, [user, authLoading, profile, profileLoading, router])

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4))
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1))

  const handleComplete = () => {
    if (!db || !user) return
    setIsSubmitting(true)

    const ageNum = parseInt(formData.age) || 0
    const learningMode = (ageNum >= 12 && ageNum <= 16) ? "Explorer Learning Mode" : "Standard Mode"

    const userData = {
      uid: user.uid,
      displayName: formData.name,
      email: user.email,
      age: ageNum,
      preferredLanguage: formData.language,
      avatarUrl: formData.avatar,
      role: "student",
      learningMode: learningMode,
      xp: 100, 
      level: 1,
      streak: 1,
      missionsCompleted: 0,
      createdAt: new Date().toISOString(),
      onboardingComplete: true
    }

    const docRef = doc(db, "users", user.uid)

    setDoc(docRef, userData, { merge: true })
      .then(() => {
        toast({
          title: "Welcome Explorer! 🚀",
          description: `Your profile is ready. Mode assigned: ${learningMode}`,
          className: "bg-green-500 text-white rounded-2xl",
        })
        // Force navigation to home once doc is written
        router.push("/")
      })
      .catch(async (error: any) => {
        setIsSubmitting(false)
        if (error.code === 'permission-denied') {
          const permissionError = new FirestorePermissionError({
            path: docRef.path,
            operation: 'write',
            requestResourceData: userData,
          } satisfies SecurityRuleContext)
          errorEmitter.emit('permission-error', permissionError)
        } else {
          toast({
            variant: "destructive",
            title: "Setup Failed",
            description: "Something went wrong while setting up your gear.",
          })
        }
      })
  }

  const progress = (step / 4) * 100

  // Show loading while deciding redirects OR while submitting
  if (authLoading || (user && profileLoading) || isSubmitting) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#E8F1F8]">
        <div className="text-center space-y-4">
          <Loader2 className="animate-spin text-primary h-12 w-12 mx-auto" />
          <p className="font-black text-primary animate-pulse">
            {isSubmitting ? "Finalizing Explorer Profile..." : "Syncing Mission Files..."}
          </p>
        </div>
      </div>
    )
  }

  // Prevent UI flash if we're redirecting home
  if (!user || profile?.onboardingComplete === true) return null

  return (
    <div className="min-h-screen bg-[#E8F1F8] flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center space-y-4">
          <Badge className="bg-primary/10 text-primary border-none px-6 py-2 rounded-full font-black uppercase tracking-widest text-xs">
            Mission: Personalization
          </Badge>
          <h1 className="text-4xl md:text-5xl font-black text-foreground tracking-tighter">
            Welcome to your <span className="text-primary italic">Learning Adventure!</span>
          </h1>
          <p className="text-muted-foreground font-bold italic">Step {step} of 4: Setting up your explorer gear</p>
          <Progress value={progress} className="h-3 rounded-full max-w-sm mx-auto" />
        </div>

        <Card className="rounded-[3rem] border-none shadow-2xl bg-white p-10 md:p-14 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 h-40 w-40 bg-primary/5 rounded-full blur-3xl" />
          
          <CardContent className="p-0 space-y-8">
            {step === 1 && (
              <div className="space-y-6 animate-in slide-in-from-right-8 duration-500">
                <div className="h-16 w-16 bg-blue-100 rounded-2xl flex items-center justify-center">
                  <User className="h-8 w-8 text-blue-600" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-3xl font-black">What's your name?</h2>
                  <p className="text-muted-foreground font-medium italic">Every legendary explorer needs a name.</p>
                </div>
                <Input 
                  placeholder="e.g. Alex Starseeker"
                  className="h-16 rounded-2xl border-2 text-xl font-bold px-6 focus-visible:ring-primary shadow-inner"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-in slide-in-from-right-8 duration-500">
                <div className="h-16 w-16 bg-orange-100 rounded-2xl flex items-center justify-center">
                  <Calendar className="h-8 w-8 text-orange-600" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-3xl font-black">How old are you?</h2>
                  <p className="text-muted-foreground font-medium italic">We'll tailor your missions based on your age.</p>
                </div>
                <Input 
                  type="number"
                  placeholder="e.g. 14"
                  className="h-16 rounded-2xl border-2 text-xl font-bold px-6 focus-visible:ring-primary shadow-inner"
                  value={formData.age}
                  onChange={(e) => setFormData({...formData, age: e.target.value})}
                />
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6 animate-in slide-in-from-right-8 duration-500">
                <div className="h-16 w-16 bg-purple-100 rounded-2xl flex items-center justify-center">
                  <Languages className="h-8 w-8 text-purple-600" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-3xl font-black">Preferred Language?</h2>
                  <p className="text-muted-foreground font-medium italic">Which tongue do you speak on your travels?</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {LANGUAGES.map(lang => (
                    <Button
                      key={lang}
                      variant={formData.language === lang ? "default" : "outline"}
                      className={`h-14 rounded-2xl font-black transition-all ${formData.language === lang ? "shadow-lg shadow-primary/20 scale-105" : ""}`}
                      onClick={() => setFormData({...formData, language: lang})}
                    >
                      {lang}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6 animate-in slide-in-from-right-8 duration-500">
                <div className="h-16 w-16 bg-green-100 rounded-2xl flex items-center justify-center">
                  <Sparkles className="h-8 w-8 text-green-600" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-3xl font-black">Choose your Avatar!</h2>
                  <p className="text-muted-foreground font-medium italic">How will other explorers see you?</p>
                </div>
                <div className="grid grid-cols-3 gap-6">
                  {AVATARS.map((url, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setFormData({...formData, avatar: url})}
                      className={`relative rounded-3xl overflow-hidden border-4 transition-all hover:scale-110 ${
                        formData.avatar === url ? "border-primary shadow-xl ring-4 ring-primary/20" : "border-transparent"
                      }`}
                    >
                      <Avatar className="h-24 w-24 rounded-none">
                        <AvatarImage src={url} />
                        <AvatarFallback>EV</AvatarFallback>
                      </Avatar>
                      {formData.avatar === url && (
                        <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                          <CheckCircle2 className="text-white h-8 w-8" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-4 pt-6">
              {step > 1 && (
                <Button 
                  variant="ghost" 
                  className="h-14 rounded-2xl font-black gap-2 px-8"
                  onClick={prevStep}
                  disabled={isSubmitting}
                >
                  <ArrowLeft className="h-5 w-5" /> Back
                </Button>
              )}
              {step < 4 ? (
                <Button 
                  className="flex-1 h-14 rounded-2xl text-lg font-black shadow-xl shadow-primary/20 gap-2"
                  onClick={nextStep}
                  disabled={(!formData.name && step === 1) || (!formData.age && step === 2)}
                >
                  Next Step <ArrowRight className="h-5 w-5" />
                </Button>
              ) : (
                <Button 
                  className="flex-1 h-14 rounded-2xl text-lg font-black shadow-xl shadow-green-200 gap-2 bg-green-600 hover:bg-green-700"
                  onClick={handleComplete}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? <Loader2 className="animate-spin" /> : <>Finish Setup <Rocket className="h-5 w-5" /></>}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
