
"use client"

import React, { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  ArrowLeft, 
  CheckCircle2, 
  XCircle, 
  Trophy, 
  Zap, 
  Star, 
  Timer,
  PartyPopper,
  ChevronRight,
  Brain
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

const QUIZ_DATA = {
  "quiz-1": {
    title: "The Big Bang Theory",
    subject: "Science",
    difficulty: "Medium",
    questions: [
      {
        question: "Which planet is closest to the Sun?",
        options: ["Mercury", "Earth", "Mars", "Venus"],
        correctAnswer: "Mercury"
      },
      {
        question: "How long ago did the Big Bang happen?",
        options: ["13.8 billion years", "4.5 billion years", "100 million years", "2 trillion years"],
        correctAnswer: "13.8 billion years"
      },
      {
        question: "What is the most abundant element in the universe?",
        options: ["Oxygen", "Carbon", "Helium", "Hydrogen"],
        correctAnswer: "Hydrogen"
      }
    ]
  },
  "quiz-3": {
    title: "Pythagorean Path",
    subject: "Math",
    difficulty: "Hard",
    questions: [
      {
        question: "In a right-angled triangle, what is the longest side called?",
        options: ["Adjacent", "Opposite", "Hypotenuse", "Base"],
        correctAnswer: "Hypotenuse"
      },
      {
        question: "What is 3 squared plus 4 squared?",
        options: ["25", "49", "12", "7"],
        correctAnswer: "25"
      }
    ]
  }
}

export default function QuizPlayer() {
  const { quizId } = useParams()
  const router = useRouter()
  const { toast } = useToast()
  
  const quiz = QUIZ_DATA[quizId as keyof typeof QUIZ_DATA] || QUIZ_DATA["quiz-1"]
  
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [isFinished, setIsFinished] = useState(false)
  const [isAnswering, setIsAnswering] = useState(false)

  const currentQuestion = quiz.questions[currentStep]
  const progress = ((currentStep) / quiz.questions.length) * 100

  const handleAnswer = (answer: string) => {
    if (isAnswering) return
    
    setIsAnswering(true)
    setSelectedAnswer(answer)
    
    const isCorrect = answer === currentQuestion.correctAnswer
    
    if (isCorrect) {
      setScore(prev => prev + 1)
      toast({
        title: "Correct Answer! 🎉",
        description: "+10 XP earned.",
        className: "bg-green-500 text-white border-none rounded-2xl",
      })
    } else {
      toast({
        variant: "destructive",
        title: "Not quite!",
        description: `The correct answer was: ${currentQuestion.correctAnswer}`,
        className: "rounded-2xl",
      })
    }

    setTimeout(() => {
      if (currentStep < quiz.questions.length - 1) {
        setCurrentStep(prev => prev + 1)
        setSelectedAnswer(null)
        setIsAnswering(false)
      } else {
        setIsFinished(true)
      }
    }, 1500)
  }

  if (isFinished) {
    return (
      <SidebarProvider>
        <div className="flex min-h-screen bg-background w-full">
          <AppSidebar />
          <SidebarInset>
            <main className="flex items-center justify-center min-h-[calc(100vh-4rem)] p-6">
              <Card className="max-w-md w-full rounded-[3rem] border-none shadow-2xl p-8 text-center space-y-8 animate-in zoom-in-95 duration-500">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse scale-150" />
                  <div className="relative h-40 w-40 bg-white rounded-full mx-auto flex items-center justify-center shadow-2xl border-8 border-primary/20">
                    <PartyPopper className="h-20 w-20 text-primary animate-bounce" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h2 className="text-4xl font-black text-foreground tracking-tighter">Quiz Complete!</h2>
                  <p className="text-xl font-bold text-muted-foreground italic">You battled well, Explorer!</p>
                </div>

                <div className="bg-muted/30 p-6 rounded-[2rem] space-y-4">
                  <div className="flex justify-between items-center px-4">
                    <span className="font-black text-muted-foreground uppercase tracking-widest text-xs">Final Score</span>
                    <span className="text-3xl font-black text-primary">{score} / {quiz.questions.length}</span>
                  </div>
                  <div className="h-3 w-full bg-white rounded-full overflow-hidden border border-muted">
                    <div 
                      className="h-full bg-primary transition-all duration-1000" 
                      style={{ width: `${(score / quiz.questions.length) * 100}%` }} 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-3xl shadow-lg border-t-4 border-yellow-500 space-y-1">
                    <Zap className="h-6 w-6 text-yellow-500 mx-auto fill-yellow-500" />
                    <div className="text-xl font-black">+{score * 20}</div>
                    <div className="text-[10px] font-black text-muted-foreground uppercase">XP Earned</div>
                  </div>
                  <div className="bg-white p-4 rounded-3xl shadow-lg border-t-4 border-accent space-y-1">
                    <Trophy className="h-6 w-6 text-accent mx-auto fill-accent" />
                    <div className="text-xs font-black truncate">Quiz Champion</div>
                    <div className="text-[10px] font-black text-muted-foreground uppercase">New Badge</div>
                  </div>
                </div>

                <Button 
                  onClick={() => router.push("/games")}
                  className="w-full h-14 rounded-2xl text-lg font-black shadow-xl shadow-primary/20 gap-2"
                >
                  Return to Arena <ChevronRight className="h-5 w-5" />
                </Button>
              </Card>
            </main>
          </SidebarInset>
        </div>
      </SidebarProvider>
    )
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-[#f0f9ff] w-full">
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 items-center justify-between px-6 border-b bg-white/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-full">
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <h1 className="text-xl font-bold text-primary flex items-center gap-2">
                <Brain className="h-6 w-6" /> {quiz.title}
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="bg-white/50 font-black border-primary/20 text-primary uppercase text-[10px] tracking-widest px-4 py-1.5 rounded-full">
                {quiz.subject} • Q{currentStep + 1} of {quiz.questions.length}
              </Badge>
            </div>
          </header>

          <main className="p-6 md:p-10 max-w-4xl mx-auto w-full space-y-8 animate-in fade-in duration-500">
            {/* Progress Header */}
            <div className="space-y-3">
              <div className="flex justify-between items-center font-black text-xs uppercase tracking-widest text-muted-foreground">
                <span>Quiz Momentum</span>
                <span>{Math.round(progress)}% Complete</span>
              </div>
              <Progress value={progress} className="h-4 bg-white shadow-inner border border-white" />
            </div>

            {/* Question Card */}
            <Card className="rounded-[3rem] border-none shadow-2xl bg-white overflow-hidden p-8 md:p-12 space-y-10">
              <div className="space-y-4 text-center">
                <div className="h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto text-primary">
                  <Star className="h-8 w-8 fill-primary" />
                </div>
                <h2 className="text-3xl md:text-4xl font-black text-foreground leading-tight tracking-tight">
                  {currentQuestion.question}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = selectedAnswer === option
                  const isCorrect = isAnswering && option === currentQuestion.correctAnswer
                  const isWrong = isAnswering && isSelected && option !== currentQuestion.correctAnswer

                  return (
                    <button
                      key={idx}
                      disabled={isAnswering}
                      onClick={() => handleAnswer(option)}
                      className={cn(
                        "h-20 rounded-3xl border-4 text-lg font-black transition-all p-6 flex items-center justify-between group",
                        !isAnswering && "border-muted bg-white hover:border-primary hover:bg-primary/5 hover:-translate-y-1 active:scale-95",
                        isCorrect && "bg-green-50 border-green-500 text-green-700 shadow-lg shadow-green-100",
                        isWrong && "bg-red-50 border-red-500 text-red-700 shadow-lg shadow-red-100",
                        isAnswering && !isCorrect && !isWrong && "opacity-50 border-muted bg-white grayscale"
                      )}
                    >
                      <span className="flex items-center gap-4">
                        <span className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs group-hover:bg-primary group-hover:text-white transition-colors">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        {option}
                      </span>
                      {isCorrect && <CheckCircle2 className="h-6 w-6" />}
                      {isWrong && <XCircle className="h-6 w-6" />}
                    </button>
                  )
                })}
              </div>
            </Card>

            {/* Sidebar Stats Footer */}
            <div className="flex justify-center gap-6">
              <div className="bg-white/50 backdrop-blur-sm px-6 py-3 rounded-2xl flex items-center gap-3 border shadow-sm">
                <Timer className="h-5 w-5 text-muted-foreground" />
                <span className="font-black text-sm text-muted-foreground">Unlimited Time</span>
              </div>
              <div className="bg-white/50 backdrop-blur-sm px-6 py-3 rounded-2xl flex items-center gap-3 border shadow-sm">
                <Zap className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                <span className="font-black text-sm text-primary">Score: {score}</span>
              </div>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
