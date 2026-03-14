"use client"

import React, { useState, useEffect, useMemo } from "react"
import { useRouter } from "next/navigation"
import { doc, setDoc, serverTimestamp } from "firebase/firestore"
import { useUser, useFirestore, useDoc } from "@/firebase"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

import { Rocket, ArrowRight, ArrowLeft, Loader2 } from "lucide-react"

import { useToast } from "@/hooks/use-toast"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

const AVATARS: string[] = [
  "/avatars/avatar1.jpg",
  "/avatars/avatar2.png",
  "/avatars/avatar3.jpg",
  "/avatars/avatar4.jpg",
  "/avatars/avatar5.png",
  "/avatars/avatar6.jpg"
]

const LANGUAGES: string[] = [
  "English",
  "Spanish",
  "French",
  "Hindi",
  "Kannada"
]

type FormDataType = {
  name: string
  age: string
  language: string
  avatar: string
}

export default function OnboardingPage() {

  const { user, loading: authLoading } = useUser()
  const db = useFirestore()
  const router = useRouter()
  const { toast } = useToast()

  const userRef = useMemo(
    () => user ? doc(db, "users", user.uid) : null,
    [user, db]
  )

  const { data: profile, loading: profileLoading } = useDoc(userRef as any)

  const [step, setStep] = useState<number>(1)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

  const [formData, setFormData] = useState<FormDataType>({
    name: "",
    age: "",
    language: "English",
    avatar: AVATARS[0]
  })

  useEffect(() => {

    if (authLoading) return

    if (!user) {
      router.replace("/login")
      return
    }

    if (profileLoading) return

    if (profile && profile.onboardingComplete === true) {
      router.replace("/")
    }

  }, [user, authLoading, profile, profileLoading, router])

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4))
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1))

  const handleComplete = async () => {

    if (!db || !user) return

    setIsSubmitting(true)

    const ageNum = parseInt(formData.age) || 0

    const learningMode =
      ageNum >= 12 && ageNum <= 16
        ? "Explorer Learning Mode"
        : "Standard Mode"

    const userData = {
      uid: user.uid,
      displayName: formData.name,
      email: user.email,
      age: ageNum,
      preferredLanguage: formData.language,
      avatarUrl: formData.avatar,
      role: "student",
      learningMode,
      xp: 100,
      level: 1,
      streak: 1,
      missionsCompleted: 0,
      onboardingComplete: true,
      createdAt: serverTimestamp()
    }

    try {

      const docRef = doc(db, "users", user.uid)

      await setDoc(docRef, userData, { merge: true })

      toast({
        title: "Welcome Explorer! 🚀",
        description: `Mode assigned: ${learningMode}`,
        className: "bg-green-500 text-white rounded-2xl",
      })

      router.replace("/")

    } catch (error) {

      toast({
        variant: "destructive",
        title: "Setup Failed",
        description: "Something went wrong while setting up your gear.",
      })

      setIsSubmitting(false)
    }
  }

  if (authLoading || profileLoading || isSubmitting) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#E8F1F8]">
        <div className="text-center space-y-4">
          <Loader2 className="animate-spin text-primary h-12 w-12 mx-auto" />
          <p className="font-black text-primary animate-pulse">
            {isSubmitting
              ? "Finalizing Explorer Profile..."
              : "Syncing Mission Files..."}
          </p>
        </div>
      </div>
    )
  }

  if (!user) return null

  const progress = (step / 4) * 100

  return (

    <div className="min-h-screen bg-[#E8F1F8] flex flex-col items-center justify-center p-6">

      <div className="max-w-2xl w-full space-y-8">

        {/* Mascot */}

        <div className="flex flex-col items-center gap-6">

          <img
            src="/waving1.gif"
            alt="Nova Bunny"
            className="w-36"
          />

          <div className="bg-white shadow-lg px-6 py-4 rounded-2xl text-center max-w-sm font-semibold text-gray-700">

            Hi Explorer! 👋 <br />

            I'm <span className="text-primary font-bold">Nova the Bunny</span>.

            <br /><br />

            I'll help you set up your learning adventure.

          </div>

        </div>

        {/* HEADER */}

        <div className="text-center space-y-4">

          <Badge className="bg-primary/10 text-primary border-none px-6 py-2 rounded-full font-black uppercase tracking-widest text-xs">
            Mission: Personalization
          </Badge>

          <h1 className="text-4xl md:text-5xl font-black tracking-tighter">
            Welcome to your{" "}
            <span className="text-primary italic">
              Learning Adventure!
            </span>
          </h1>

          <p className="text-muted-foreground font-bold italic">
            Step {step} of 4
          </p>

          <Progress
            value={progress}
            className="h-3 rounded-full max-w-sm mx-auto"
          />

        </div>

        {/* CARD */}

        <Card className="rounded-[3rem] border-none shadow-2xl bg-white p-10 md:p-14">

          <CardContent className="p-0 space-y-8">

            {/* STEP 1 */}

            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-3xl font-black">
                  What's your name?
                </h2>

                <Input
                  placeholder="Explorer name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value
                    })
                  }
                />
              </div>
            )}

            {/* STEP 2 */}

            {step === 2 && (
              <div className="space-y-6">

                <h2 className="text-3xl font-black">
                  How old are you?
                </h2>

                <Input
                  type="number"
                  placeholder="Age"
                  value={formData.age}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      age: e.target.value
                    })
                  }
                />
              </div>
            )}

            {/* STEP 3 */}

            {step === 3 && (
              <div className="space-y-6">

                <h2 className="text-3xl font-black">
                  Preferred Language
                </h2>

                <div className="grid grid-cols-3 gap-3">

                  {LANGUAGES.map(lang => (

                    <Button
                      key={lang}
                      variant={
                        formData.language === lang
                          ? "default"
                          : "outline"
                      }
                      onClick={() =>
                        setFormData({
                          ...formData,
                          language: lang
                        })
                      }
                    >
                      {lang}
                    </Button>

                  ))}

                </div>
              </div>
            )}

            {/* STEP 4 */}

            {step === 4 && (
              <div className="space-y-6">

                <h2 className="text-3xl font-black">
                  Choose your Avatar
                </h2>

                <div className="grid grid-cols-3 gap-6">

                  {AVATARS.map((url, i) => (

                    <button
                      key={i}
                      onClick={() =>
                        setFormData({
                          ...formData,
                          avatar: url
                        })
                      }
                    >

                      <Avatar
                        className={cn(
                          "h-24 w-24 cursor-pointer border-4 transition-all duration-300",
                          formData.avatar === url
                            ? "border-primary scale-110 shadow-lg"
                            : "border-transparent hover:scale-105"
                        )}
                      >

                        <AvatarImage src={url} />

                        <AvatarFallback>EV</AvatarFallback>

                      </Avatar>

                    </button>

                  ))}

                </div>
              </div>
            )}

            {/* NAVIGATION */}

            <div className="flex gap-4 pt-6">

              {step > 1 && (
                <Button onClick={prevStep}>
                  <ArrowLeft /> Back
                </Button>
              )}

              {step < 4 ? (

                <Button
                  className="flex-1"
                  onClick={nextStep}
                  disabled={
                    (!formData.name && step === 1) ||
                    (!formData.age && step === 2)
                  }
                >
                  Next <ArrowRight />
                </Button>

              ) : (

                <Button
                  className="flex-1 bg-green-600 hover:bg-green-700"
                  onClick={handleComplete}
                  disabled={isSubmitting}
                >
                  Finish Setup <Rocket />
                </Button>

              )}

            </div>

          </CardContent>

        </Card>

      </div>

    </div>

  )
}