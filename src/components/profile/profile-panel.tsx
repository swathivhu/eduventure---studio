
"use client"

import React, { useState, useEffect, useMemo } from "react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { 
  Trophy, 
  Star, 
  Flame, 
  Zap, 
  Award, 
  User, 
  Languages, 
  Calendar,
  Pencil,
  Save,
  X,
  Sparkles,
  Rocket,
  Loader2,
  CheckCircle2
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useUser, useFirestore, useDoc } from "@/firebase"
import { doc, updateDoc } from "firebase/firestore"
import { motion, AnimatePresence } from "framer-motion"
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

interface ProfilePanelProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const ALL_BADGES = [
  { id: 'quiz', name: "Quiz Champion", icon: Trophy, color: "bg-yellow-100 text-yellow-600" },
  { id: 'science', name: "Science Explorer", icon: Award, color: "bg-green-100 text-green-600" },
  { id: 'streak', name: "Streak Master", icon: Flame, color: "bg-orange-100 text-orange-600" },
  { id: 'speed', name: "Speed Demon", icon: Zap, color: "bg-blue-100 text-blue-600" },
  { id: 'art', name: "Creative Legend", icon: Sparkles, color: "bg-purple-100 text-purple-600" },
]

export function ProfilePanel({ open, onOpenChange }: ProfilePanelProps) {
  const { user } = useUser()
  const db = useFirestore()
  const { toast } = useToast()

  const userRef = useMemo(() => user ? doc(db, "users", user.uid) : null, [user, db])
  const { data: profile, loading: profileLoading } = useDoc(userRef as any)

  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  // Form State
  const [formData, setFormData] = useState({
    displayName: "",
    preferredLanguage: "",
    avatarUrl: ""
  })

  // Pre-fill form when modal opens
  useEffect(() => {
    if (isEditModalOpen && profile) {
      setFormData({
        displayName: profile.displayName || "",
        preferredLanguage: profile.preferredLanguage || "English",
        avatarUrl: profile.avatarUrl || AVATARS[0]
      })
    }
  }, [isEditModalOpen, profile])

  const handleSave = async () => {
    if (!user || !db) return
    setIsSaving(true)

    try {
      const docRef = doc(db, "users", user.uid)
      await updateDoc(docRef, {
        displayName: formData.displayName,
        preferredLanguage: formData.preferredLanguage,
        avatarUrl: formData.avatarUrl
      })

      toast({
        title: "Profile Updated Successfully",
        description: "Your explorer gear has been updated!",
        className: "bg-green-500 text-white rounded-2xl",
      })
      setIsEditModalOpen(false)
    } catch (error) {
      console.error(error)
      toast({
        variant: "destructive",
        title: "Update Failed",
        description: "Something went wrong while saving your profile.",
      })
    } finally {
      setIsSaving(false)
    }
  }

  if (profileLoading) return null
  if (!profile) return null

  const xpToNextLevel = (profile.level || 1) * 1000
  const progressPercent = Math.min(((profile.xp || 0) / xpToNextLevel) * 100, 100)

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent className="sm:max-w-md bg-[#f8fafc] overflow-y-auto border-none">
          <SheetHeader className="mb-8">
            <SheetTitle className="text-2xl font-black text-primary flex items-center gap-2">
              <Rocket className="h-6 w-6" /> Explorer Profile
            </SheetTitle>
            <SheetDescription className="font-medium italic">
              Your personal learning command center.
            </SheetDescription>
          </SheetHeader>

          <div className="space-y-10 pb-10">
            {/* Header Card */}
            <div className="bg-white rounded-[2rem] p-8 shadow-xl border-4 border-white flex flex-col items-center text-center space-y-4 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-primary to-accent opacity-10 -z-10" />
              
              <div className="relative">
                <Avatar className="h-28 w-28 border-4 border-white shadow-2xl">
                  <AvatarImage src={profile.avatarUrl} />
                  <AvatarFallback className="text-2xl font-black bg-primary text-white">
                    {profile.displayName?.charAt(0) || "E"}
                  </AvatarFallback>
                </Avatar>
                <Button 
                  size="icon" 
                  className="absolute -bottom-2 -right-2 rounded-full h-10 w-10 shadow-lg border-2 border-white bg-indigo-600 text-white hover:bg-indigo-700"
                  onClick={() => setIsEditModalOpen(true)}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-black">{profile.displayName}</h3>
                <Badge variant="secondary" className="bg-primary/10 text-primary border-none font-black uppercase tracking-widest text-[10px] px-3">
                  Level {profile.level || 1} • {profile.learningMode || "Explorer"}
                </Badge>
              </div>

              <div className="w-full space-y-2 pt-4">
                <div className="flex justify-between text-xs font-black uppercase tracking-widest text-muted-foreground">
                  <span>Next Level Milestone</span>
                  <span>{profile.xp || 0} / {xpToNextLevel} XP</span>
                </div>
                <Progress value={progressPercent} className="h-3 bg-muted rounded-full overflow-hidden border border-muted" />
              </div>
            </div>

            {/* Student Information */}
            <section className="space-y-4">
              <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2 px-2">
                <User className="h-4 w-4" /> Student Information
              </h4>
              <div className="bg-white rounded-3xl p-6 shadow-sm border divide-y">
                <div className="flex justify-between py-3">
                  <span className="text-sm font-bold text-muted-foreground">Age</span>
                  <span className="text-sm font-black">{profile.age || "???"} Years Old</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-sm font-bold text-muted-foreground">Preferred Language</span>
                  <span className="text-sm font-black flex items-center gap-2">
                    <Languages className="h-4 w-4 text-primary" /> {profile.preferredLanguage || "English"}
                  </span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-sm font-bold text-muted-foreground">Learning Streak</span>
                  <span className="text-sm font-black flex items-center gap-2 text-orange-600">
                    <Flame className="h-4 w-4 fill-orange-500" /> {profile.streak || 0} Days
                  </span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-sm font-bold text-muted-foreground">Total XP Earned</span>
                  <span className="text-sm font-black flex items-center gap-2 text-primary">
                    <Zap className="h-4 w-4 fill-primary" /> {(profile.xp || 0).toLocaleString()} XP
                  </span>
                </div>
              </div>
            </section>

            {/* Achievements Section */}
            <section className="space-y-4">
              <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2 px-2">
                <Star className="h-4 w-4" /> Achievement Hall
              </h4>
              <div className="grid grid-cols-2 gap-4">
                {ALL_BADGES.map((badge) => (
                  <div 
                    key={badge.id} 
                    className="bg-white p-4 rounded-3xl shadow-sm border flex flex-col items-center text-center gap-2 hover:scale-105 transition-transform"
                  >
                    <div className={`h-12 w-12 rounded-2xl ${badge.color} flex items-center justify-center shadow-md`}>
                      <badge.icon className="h-6 w-6" />
                    </div>
                    <span className="text-[10px] font-black leading-tight">{badge.name}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </SheetContent>
      </Sheet>

      {/* Edit Profile Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="sm:max-w-2xl rounded-[3rem] p-0 border-none overflow-hidden bg-[#f8fafc] shadow-2xl">
          <AnimatePresence>
            {isEditModalOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="flex flex-col max-h-[90vh]"
              >
                <DialogHeader className="p-10 bg-white border-b relative">
                  <DialogTitle className="text-4xl font-black text-primary tracking-tighter">
                    Edit Explorer Gear
                  </DialogTitle>
                  <p className="text-muted-foreground font-bold italic text-lg">Customize your presence in the galaxy!</p>
                </DialogHeader>

                <div className="p-10 space-y-10 overflow-y-auto">
                  {/* Avatar Selection */}
                  <div className="space-y-6">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-2">Choose Your Explorer Identity</label>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
                      {AVATARS.map((url) => (
                        <button
                          key={url}
                          onClick={() => setFormData({ ...formData, avatarUrl: url })}
                          className={cn(
                            "relative group rounded-3xl p-1 transition-all duration-300",
                            formData.avatarUrl === url ? "ring-4 ring-primary scale-110 shadow-xl" : "hover:scale-105"
                          )}
                        >
                          <Avatar className="h-16 w-16 sm:h-20 sm:w-20 border-4 border-white shadow-md">
                            <AvatarImage src={url} />
                            <AvatarFallback>EV</AvatarFallback>
                          </Avatar>
                          {formData.avatarUrl === url && (
                            <div className="absolute -top-2 -right-2 bg-primary text-white p-1 rounded-full shadow-lg animate-bounce">
                              <CheckCircle2 className="h-4 w-4" />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {/* Name Input */}
                    <div className="space-y-3">
                      <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-2">Explorer Name</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input 
                          placeholder="Enter your name"
                          value={formData.displayName}
                          onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                          className="h-16 rounded-2xl border-2 border-slate-200 focus-visible:ring-primary font-bold text-lg px-6 pl-12 shadow-inner"
                        />
                      </div>
                    </div>

                    {/* Language Selection */}
                    <div className="space-y-3">
                      <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-2">Primary Language</label>
                      <div className="grid grid-cols-2 gap-2">
                        {LANGUAGES.map((lang) => (
                          <Button
                            key={lang}
                            type="button"
                            variant={formData.preferredLanguage === lang ? "default" : "outline"}
                            onClick={() => setFormData({ ...formData, preferredLanguage: lang })}
                            className={cn(
                              "h-12 rounded-xl font-bold transition-all",
                              formData.preferredLanguage === lang ? "shadow-lg shadow-primary/20 scale-105" : "bg-white"
                            )}
                          >
                            {lang}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-10 bg-white border-t flex gap-4">
                  <Button 
                    variant="ghost" 
                    onClick={() => setIsEditModalOpen(false)}
                    className="flex-1 h-16 rounded-2xl font-black text-muted-foreground text-lg"
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleSave}
                    disabled={isSaving || !formData.displayName}
                    className="flex-1 h-16 rounded-2xl font-black text-xl shadow-2xl shadow-primary/20 gap-3"
                  >
                    {isSaving ? <Loader2 className="h-6 w-6 animate-spin" /> : <Save className="h-6 w-6" />}
                    Save Explorer Gear
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>
    </>
  )
}
