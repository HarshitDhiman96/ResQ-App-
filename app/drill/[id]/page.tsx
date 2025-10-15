"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { Navbar } from "@/components/layout/navbar"
import { DrillStepComponent } from "@/components/drill/drill-step"
import { DrillResults } from "@/components/drill/drill-results"
import { ThemeProvider } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Target, Play, AlertTriangle } from "lucide-react"
import type { VirtualDrill, DrillParticipation, DrillProgress } from "@/types/drill"

// Mock drill data
const mockDrills: Record<string, VirtualDrill> = {
  "1": {
    id: "1",
    title: "Fire Emergency Evacuation",
    description: "Learn proper fire evacuation procedures and emergency response protocols",
    type: "fire",
    difficulty: "medium",
    estimatedDuration: 600, // 10 minutes
    totalPoints: 100,
    passingScore: 75,
    instructions: [
      "Follow all instructions carefully",
      "Make decisions quickly but thoughtfully",
      "Remember: Safety is the top priority",
      "Apply what you've learned in training",
    ],
    steps: [
      {
        id: "step1",
        title: "Fire Alarm Activation",
        description: "You hear the fire alarm in your classroom. Smoke is visible in the hallway.",
        instruction: "What should you do first?",
        type: "decision",
        options: [
          "Gather your belongings and exit slowly",
          "Immediately alert others and begin evacuation",
          "Check if it's a false alarm",
          "Call your parents first",
        ],
        correctOption: 1,
        timeLimit: 30,
        points: 20,
      },
      {
        id: "step2",
        title: "Evacuation Route",
        description: "The main exit is blocked by smoke. You need to find an alternative route.",
        instruction: "Choose the safest evacuation route:",
        type: "decision",
        options: [
          "Use the elevator to get down quickly",
          "Break a window and jump out",
          "Find the nearest alternative stairwell",
          "Wait in the classroom for help",
        ],
        correctOption: 2,
        timeLimit: 25,
        points: 25,
      },
      {
        id: "step3",
        title: "Assembly Point",
        description: "You've safely exited the building. Other students are gathering in different areas.",
        instruction: "Go to the designated assembly point and report to your teacher",
        type: "action",
        timeLimit: 20,
        points: 15,
      },
      {
        id: "step4",
        title: "Emergency Services",
        description: "Fire trucks have arrived. A firefighter asks if everyone from your class is accounted for.",
        instruction: "What information should you provide?",
        type: "decision",
        options: [
          "Just say everyone is safe",
          "Provide accurate headcount and report any missing persons",
          "Let the teacher handle everything",
          "Ask to go back inside to check",
        ],
        correctOption: 1,
        timeLimit: 30,
        points: 25,
      },
      {
        id: "step5",
        title: "Post-Emergency Protocol",
        description: "The emergency is over. You're now learning about post-fire procedures.",
        instruction: "Remember: Never re-enter the building until authorities give the all-clear signal.",
        type: "information",
        points: 15,
      },
    ],
  },
}

export default function DrillPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const params = useParams()
  const drillId = params.id as string

  const [drill, setDrill] = useState<VirtualDrill | null>(null)
  const [drillState, setDrillState] = useState<"intro" | "active" | "results">("intro")
  const [progress, setProgress] = useState<DrillProgress>({
    currentStep: 0,
    responses: {},
    startTime: 0,
    timeSpent: 0,
  })
  const [participation, setParticipation] = useState<DrillParticipation | null>(null)
  const [stepTimeRemaining, setStepTimeRemaining] = useState<number | undefined>(undefined)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
      return
    }

    if (user?.role !== "student") {
      router.push("/")
      return
    }

    // Load drill data
    const drillData = mockDrills[drillId]
    if (!drillData) {
      router.push("/student")
      return
    }

    setDrill(drillData)
    setIsLoading(false)
  }, [isAuthenticated, user, router, drillId])

  const startDrill = () => {
    setDrillState("active")
    setProgress({
      currentStep: 0,
      responses: {},
      startTime: Date.now(),
      timeSpent: 0,
    })

    // Set timer for first step if it has a time limit
    const firstStep = drill!.steps[0]
    if (firstStep.timeLimit) {
      setStepTimeRemaining(firstStep.timeLimit)
      startStepTimer(firstStep.timeLimit)
    }
  }

  const startStepTimer = (timeLimit: number) => {
    setStepTimeRemaining(timeLimit)
    const timer = setInterval(() => {
      setStepTimeRemaining((prev) => {
        if (prev === undefined || prev <= 1) {
          clearInterval(timer)
          handleStepTimeout()
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const handleStepTimeout = () => {
    // Auto-advance to next step with 0 points
    const currentStep = drill!.steps[progress.currentStep]
    const timeoutResponse = {
      stepId: currentStep.id,
      timedOut: true,
      points: 0,
      timeSpent: currentStep.timeLimit || 0,
    }

    setProgress((prev) => ({
      ...prev,
      responses: { ...prev.responses, [currentStep.id]: timeoutResponse },
    }))

    setTimeout(() => handleNext(), 1000)
  }

  const handleStepComplete = (response: any) => {
    setProgress((prev) => ({
      ...prev,
      responses: { ...prev.responses, [response.stepId]: response },
    }))
  }

  const handleNext = () => {
    if (progress.currentStep < drill!.steps.length - 1) {
      const nextStepIndex = progress.currentStep + 1
      const nextStep = drill!.steps[nextStepIndex]

      setProgress((prev) => ({
        ...prev,
        currentStep: nextStepIndex,
      }))

      // Set timer for next step if it has a time limit
      if (nextStep.timeLimit) {
        startStepTimer(nextStep.timeLimit)
      } else {
        setStepTimeRemaining(undefined)
      }
    } else {
      finishDrill()
    }
  }

  const finishDrill = () => {
    const timeSpent = Math.floor((Date.now() - progress.startTime) / 1000)
    let totalScore = 0

    Object.values(progress.responses).forEach((response) => {
      totalScore += response.points || 0
    })

    const newParticipation: DrillParticipation = {
      id: Date.now().toString(),
      drillId: drill!.id,
      userId: user!.id,
      startedAt: new Date(progress.startTime).toISOString(),
      completedAt: new Date().toISOString(),
      currentStep: drill!.steps.length,
      responses: progress.responses,
      score: totalScore,
      timeSpent,
      status: "completed",
    }

    setParticipation(newParticipation)
    setDrillState("results")
  }

  const handleRetakeDrill = () => {
    setDrillState("intro")
    setProgress({
      currentStep: 0,
      responses: {},
      startTime: 0,
      timeSpent: 0,
    })
    setParticipation(null)
    setStepTimeRemaining(undefined)
  }

  const handleBackToDashboard = () => {
    router.push("/student")
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "fire":
        return "🔥"
      case "earthquake":
        return "🌍"
      case "flood":
        return "🌊"
      default:
        return "⚠️"
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "hard":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  if (isLoading) {
    return (
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading drill...</p>
          </div>
        </div>
      </ThemeProvider>
    )
  }

  if (!drill) {
    return (
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <div className="min-h-screen bg-background">
          <Navbar />
          <div className="container mx-auto px-4 py-6">
            <div className="text-center">
              <h1 className="text-2xl font-bold mb-4">Drill Not Found</h1>
              <Button onClick={() => router.push("/student")}>Back to Dashboard</Button>
            </div>
          </div>
        </div>
      </ThemeProvider>
    )
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <div className="min-h-screen bg-background">
        <Navbar />

        <main className="container mx-auto px-4 py-6">
          {drillState === "intro" && (
            <div className="max-w-2xl mx-auto">
              <Card>
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl flex items-center justify-center gap-2">
                    <span className="text-3xl">{getTypeIcon(drill.type)}</span>
                    {drill.title}
                  </CardTitle>
                  <CardDescription className="text-lg">{drill.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex justify-center gap-4">
                    <Badge variant="outline" className="text-sm">
                      <AlertTriangle className="mr-1 h-4 w-4" />
                      {drill.type} drill
                    </Badge>
                    <Badge className={getDifficultyColor(drill.difficulty)} variant="outline">
                      {drill.difficulty}
                    </Badge>
                    <Badge variant="outline" className="text-sm">
                      <Clock className="mr-1 h-4 w-4" />~{Math.floor(drill.estimatedDuration / 60)} min
                    </Badge>
                    <Badge variant="outline" className="text-sm">
                      <Target className="mr-1 h-4 w-4" />
                      {drill.steps.length} steps
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-primary">{drill.totalPoints}</div>
                      <div className="text-sm text-muted-foreground">Total Points</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{drill.passingScore}%</div>
                      <div className="text-sm text-muted-foreground">Passing Score</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium">Instructions:</h4>
                    <ul className="space-y-2">
                      {drill.instructions.map((instruction, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="text-primary">•</span>
                          {instruction}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="text-center space-y-4">
                    <p className="text-muted-foreground">
                      This virtual drill will test your emergency response knowledge and decision-making skills.
                    </p>
                    <Button onClick={startDrill} size="lg" className="w-full">
                      <Play className="mr-2 h-4 w-4" />
                      Start Emergency Drill
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {drillState === "active" && (
            <DrillStepComponent
              step={drill.steps[progress.currentStep]}
              stepNumber={progress.currentStep + 1}
              totalSteps={drill.steps.length}
              onStepComplete={handleStepComplete}
              onNext={handleNext}
              timeRemaining={stepTimeRemaining}
            />
          )}

          {drillState === "results" && participation && (
            <DrillResults
              drill={drill}
              participation={participation}
              onRetakeDrill={handleRetakeDrill}
              onBackToDashboard={handleBackToDashboard}
            />
          )}
        </main>
      </div>
    </ThemeProvider>
  )
}
