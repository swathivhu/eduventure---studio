
"use client"

import React, { useState } from "react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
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
  Rocket
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ProfilePanelProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

// Mocked achievements for the visual demonstration
const ALL_BADGES = [
  { id: 'quiz', name: "Quiz Champion", icon: Trophy, color: "bg-yellow-100 text-yellow-600" },
  { id: 'science', name: "Science Explorer", icon: Award, color: "bg-green-100 text-green-600" },
  { id: 'streak', name: "Streak Master", icon: Flame, color: "bg-orange-100 text-orange-600" },
  { id: 'speed', name: "Speed Demon", icon: Zap, color: "bg-blue-100 text-blue-600" },
  { id: 'art', name: "Creative Legend", icon: Sparkles, color: "bg-purple-100 text-purple-600" },
]

export function ProfilePanel({ open, onOpenChange }: ProfilePanelProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: "Alex Explorer",
    age: 14,
    preferredLanguage: "English",
    xp: 2450,
    level: 12,
    streak: 7,
    avatarUrl: "https://picsum.photos/seed/student-1/200/200",
    role: "Grand Scholar"
  })
  const { toast } = useToast()

  const xpToNextLevel = 3000
  const progressPercent = (profile.xp / xpToNextLevel) * 100

  const handleSave = () => {
    setIsEditing(false)
    toast({
      title: "Profile Updated!",
      description: "Your explorer credentials have been saved successfully.",
    })
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-md bg-[#f8fafc] overflow-y-auto">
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
          <div className="bg-white rounded-[2rem] p-8 shadow-xl border-4 border-white flex flex-col items-center text-center space-y-4 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-primary to-accent opacity-10 -z-10" />
            
            <div className="relative">
              <Avatar className="h-28 w-28 border-4 border-white shadow-2xl">
                <AvatarImage src={profile.avatarUrl} />
                <AvatarFallback className="text-2xl font-black bg-primary text-white">AE</AvatarFallback>
              </Avatar>
              {!isEditing && (
                <Button 
                  size="icon" 
                  variant="secondary" 
                  className="absolute -bottom-2 -right-2 rounded-full h-10 w-10 shadow-lg border-2 border-white"
                  onClick={() => setIsEditing(true)}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
              )}
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-black">{profile.name}</h3>
              <Badge variant="secondary" className="bg-primary/10 text-primary border-none font-black uppercase tracking-widest text-[10px] px-3">
                Level {profile.level} • {profile.role}
              </Badge>
            </div>

            <div className="w-full space-y-2 pt-4">
              <div className="flex justify-between text-xs font-black uppercase tracking-widest text-muted-foreground">
                <span>Progress to Level {profile.level + 1}</span>
                <span>{profile.xp} / {xpToNextLevel} XP</span>
              </div>
              <Progress value={progressPercent} className="h-3 bg-muted rounded-full overflow-hidden border border-muted" />
            </div>
          </div>

          {/* Student Information */}
          <section className="space-y-4">
            <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2 px-2">
              <User className="h-4 w-4" /> Student Information
            </h4>
            <div className="grid grid-cols-1 gap-4">
              {isEditing ? (
                <div className="bg-white rounded-3xl p-6 shadow-sm border space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-muted-foreground ml-2">Nickname</label>
                    <Input 
                      value={profile.name} 
                      onChange={(e) => setProfile({...profile, name: e.target.value})}
                      className="rounded-xl border-2 focus-visible:ring-primary h-12 font-bold"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-muted-foreground ml-2">Language</label>
                    <Input 
                      value={profile.preferredLanguage} 
                      onChange={(e) => setProfile({...profile, preferredLanguage: e.target.value})}
                      className="rounded-xl border-2 focus-visible:ring-primary h-12 font-bold"
                    />
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button onClick={handleSave} className="flex-1 rounded-xl font-black gap-2 h-12">
                      <Save className="h-4 w-4" /> Save
                    </Button>
                    <Button variant="ghost" onClick={() => setIsEditing(false)} className="rounded-xl font-black h-12">
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl p-6 shadow-sm border divide-y">
                  <div className="flex justify-between py-3">
                    <span className="text-sm font-bold text-muted-foreground">Age</span>
                    <span className="text-sm font-black">{profile.age} Years Old</span>
                  </div>
                  <div className="flex justify-between py-3">
                    <span className="text-sm font-bold text-muted-foreground">Preferred Language</span>
                    <span className="text-sm font-black flex items-center gap-2">
                      <Languages className="h-4 w-4 text-primary" /> {profile.preferredLanguage}
                    </span>
                  </div>
                  <div className="flex justify-between py-3">
                    <span className="text-sm font-bold text-muted-foreground">Learning Streak</span>
                    <span className="text-sm font-black flex items-center gap-2 text-orange-600">
                      <Flame className="h-4 w-4 fill-orange-500" /> {profile.streak} Days
                    </span>
                  </div>
                  <div className="flex justify-between py-3">
                    <span className="text-sm font-bold text-muted-foreground">Total XP Earned</span>
                    <span className="text-sm font-black flex items-center gap-2 text-primary">
                      <Zap className="h-4 w-4 fill-primary" /> {profile.xp.toLocaleString()} XP
                    </span>
                  </div>
                </div>
              )}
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
  )
}
