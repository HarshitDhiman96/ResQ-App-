"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { Navbar } from "@/components/layout/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Clock, Trophy, Star, CheckCircle, XCircle } from "lucide-react"
import { toast } from "@/hooks/use-toast"

interface PuzzleGame {
  id: string
  title: string
  type: "drag-drop" | "sequence" | "matching" | "scenario"
  difficulty: "easy" | "medium" | "hard"
  category: "fire" | "earthquake" | "flood" | "general"
  description: string
  points: number
  timeLimit: number
  questions: PuzzleQuestion[]
}

interface PuzzleQuestion {
  id: string
  type: "multiple-choice" | "drag-drop" | "sequence" | "matching"
  question: string
  options?: string[]
  correctAnswer?: string | string[]
  items?: { id: string; text: string; category?: string }[]
  explanation: string
}

// Mock puzzle data
const mockPuzzles: Record<string, PuzzleGame> = {
  "1": {
    id: "1",
    title: "Fire Evacuation Route",
    type: "sequence",
    difficulty: "easy",
    category: "fire",
    description: "Arrange the correct evacuation steps in order",
    points: 50,
    timeLimit: 120,
    questions: [
      {
        id: "q1",
        type: "sequence",
        question: "Arrange these fire evacuation steps in the correct order:",
        items: [
          { id: "1", text: "Stay calm and don't panic" },
          { id: "2", text: "Alert others by shouting 'Fire!'" },
          { id: "3", text: "Exit through nearest safe route" },
          { id: "4", text: "Close doors behind you" },
          { id: "5", text: "Meet at assembly point" },
        ],
        correctAnswer: ["1", "2", "4", "3", "5"],
        explanation: "The correct sequence ensures personal safety while alerting others and preventing fire spread.",
      },
    ],
  },
  "2": {
    id: "2",
    title: "Earthquake Safety Kit",
    type: "matching",
    difficulty: "medium",
    category: "earthquake",
    description: "Match emergency supplies with their uses",
    points: 75,
    timeLimit: 180,
    questions: [
      {
        id: "q1",
        type: "matching",
        question: "Match each emergency supply with its primary use:",
        items: [
          { id: "flashlight", text: "Flashlight", category: "supply" },
          { id: "water", text: "Water bottles", category: "supply" },
          { id: "first-aid", text: "First aid kit", category: "supply" },
          { id: "radio", text: "Battery radio", category: "supply" },
          { id: "light", text: "Provides light in darkness", category: "use" },
          { id: "hydration", text: "Prevents dehydration", category: "use" },
          { id: "medical", text: "Treats injuries", category: "use" },
          { id: "communication", text: "Receives emergency updates", category: "use" },
        ],
        correctAnswer: ["flashlight-light", "water-hydration", "first-aid-medical", "radio-communication"],
        explanation: "Each emergency supply serves a specific critical function during disasters.",
      },
    ],
  },
}

export default function PuzzlePage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const params = useParams()
  const puzzleId = params.id as string

  const [puzzle, setPuzzle] = useState<PuzzleGame | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [userAnswers, setUserAnswers] = useState<Record<string, any>>({})
  const [timeLeft, setTimeLeft] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [score, setScore] = useState(0)
  const [draggedItems, setDraggedItems] = useState<string[]>([])
  const [matches, setMatches] = useState<Record<string, string>>({})

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "student") {
      router.push("/")
      return
    }

    const foundPuzzle = mockPuzzles[puzzleId]
    if (!foundPuzzle) {
      toast({
        title: "Puzzle Not Found",
        description: "The requested puzzle could not be found.",
        variant: "destructive",
      })
      router.push("/student")
      return
    }

    setPuzzle(foundPuzzle)
    setTimeLeft(foundPuzzle.timeLimit)
  }, [isAuthenticated, user, puzzleId, router])

  useEffect(() => {
    if (timeLeft > 0 && !isCompleted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0 && !isCompleted) {
      handleSubmitPuzzle()
    }
  }, [timeLeft, isCompleted])

  const handleSubmitPuzzle = () => {
    if (!puzzle) return

    let correctAnswers = 0
    const totalQuestions = puzzle.questions.length

    puzzle.questions.forEach((question) => {
      const userAnswer = userAnswers[question.id]
      if (JSON.stringify(userAnswer) === JSON.stringify(question.correctAnswer)) {
        correctAnswers++
      }
    })

    const finalScore = Math.round((correctAnswers / totalQuestions) * 100)
    setScore(finalScore)
    setIsCompleted(true)

    toast({
      title: "Puzzle Completed!",
      description: `You scored ${finalScore}% and earned ${Math.round((finalScore / 100) * puzzle.points)} points!`,
    })
  }

  const handleDragStart = (e: React.DragEvent, itemId: string) => {
    e.dataTransfer.setData("text/plain", itemId)
  }

  const handleDrop = (e: React.DragEvent, position: number) => {
    e.preventDefault()
    const itemId = e.dataTransfer.getData("text/plain")
    const newOrder = [...draggedItems]
    newOrder[position] = itemId
    setDraggedItems(newOrder)

    const question = puzzle?.questions[currentQuestion]
    if (question) {
      setUserAnswers({
        ...userAnswers,
        [question.id]: newOrder.filter(Boolean),
      })
    }
  }

  const handleMatchClick = (supplyId: string, useId: string) => {
    const newMatches = { ...matches }
    const matchKey = `${supplyId}-${useId}`

    if (newMatches[supplyId] === useId) {
      delete newMatches[supplyId]
    } else {
      newMatches[supplyId] = useId
    }

    setMatches(newMatches)

    const question = puzzle?.questions[currentQuestion]
    if (question) {
      const matchArray = Object.entries(newMatches).map(([supply, use]) => `${supply}-${use}`)
      setUserAnswers({
        ...userAnswers,
        [question.id]: matchArray,
      })
    }
  }

  if (!puzzle) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Loading puzzle...</p>
        </div>
      </div>
    )
  }

  const question = puzzle.questions[currentQuestion]
  const progress = ((currentQuestion + 1) / puzzle.questions.length) * 100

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

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-6">
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4">
                {score >= 80 ? (
                  <CheckCircle className="h-16 w-16 text-green-500" />
                ) : score >= 60 ? (
                  <Star className="h-16 w-16 text-yellow-500" />
                ) : (
                  <XCircle className="h-16 w-16 text-red-500" />
                )}
              </div>
              <CardTitle className="text-2xl">Puzzle Completed!</CardTitle>
              <CardDescription>
                {score >= 80 ? "Excellent work!" : score >= 60 ? "Good job!" : "Keep practicing!"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold text-primary">{score}%</div>
                <div className="flex items-center justify-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-500" />
                  <span className="font-medium">{Math.round((score / 100) * puzzle.points)} Points Earned</span>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold">Review:</h3>
                {puzzle.questions.map((q, index) => (
                  <div key={q.id} className="p-4 border rounded-lg">
                    <p className="font-medium mb-2">
                      Question {index + 1}: {q.question}
                    </p>
                    <p className="text-sm text-muted-foreground">{q.explanation}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <Button onClick={() => router.push("/student")} className="flex-1">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
                <Button variant="outline" onClick={() => window.location.reload()} className="flex-1">
                  Try Again
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="sm" onClick={() => router.push("/student")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{puzzle.title}</h1>
            <p className="text-muted-foreground">{puzzle.description}</p>
          </div>
          <div className="flex items-center gap-4">
            <Badge className={getDifficultyColor(puzzle.difficulty)}>{puzzle.difficulty}</Badge>
            <div className="flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4" />
              {formatTime(timeLeft)}
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span>
              Question {currentQuestion + 1} of {puzzle.questions.length}
            </span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} />
        </div>

        {/* Question */}
        <Card>
          <CardHeader>
            <CardTitle>{question.question}</CardTitle>
          </CardHeader>
          <CardContent>
            {question.type === "sequence" && (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">Drag items to arrange them in the correct order:</p>
                <div className="grid gap-3">
                  {question.items?.map((item, index) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 p-3 border rounded-lg"
                      onDrop={(e) => handleDrop(e, index)}
                      onDragOver={(e) => e.preventDefault()}
                    >
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </div>
                      <div
                        draggable
                        onDragStart={(e) => handleDragStart(e, item.id)}
                        className="flex-1 p-2 bg-muted rounded cursor-move hover:bg-muted/80"
                      >
                        {item.text}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {question.type === "matching" && (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">Click to match supplies with their uses:</p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3">Emergency Supplies</h4>
                    <div className="space-y-2">
                      {question.items
                        ?.filter((item) => item.category === "supply")
                        .map((item) => (
                          <div
                            key={item.id}
                            className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                              matches[item.id] ? "bg-primary/10 border-primary" : "hover:bg-muted/50"
                            }`}
                          >
                            {item.text}
                          </div>
                        ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-3">Uses</h4>
                    <div className="space-y-2">
                      {question.items
                        ?.filter((item) => item.category === "use")
                        .map((item) => (
                          <div
                            key={item.id}
                            className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                              Object.values(matches).includes(item.id)
                                ? "bg-primary/10 border-primary"
                                : "hover:bg-muted/50"
                            }`}
                            onClick={() => {
                              const selectedSupply =
                                Object.keys(matches).find((key) => !matches[key]) ||
                                question.items?.find((i) => i.category === "supply")?.id
                              if (selectedSupply) {
                                handleMatchClick(selectedSupply, item.id)
                              }
                            }}
                          >
                            {item.text}
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-6">
              <Button
                variant="outline"
                disabled={currentQuestion === 0}
                onClick={() => setCurrentQuestion(currentQuestion - 1)}
              >
                Previous
              </Button>
              {currentQuestion === puzzle.questions.length - 1 ? (
                <Button onClick={handleSubmitPuzzle}>Submit Puzzle</Button>
              ) : (
                <Button onClick={() => setCurrentQuestion(currentQuestion + 1)} disabled={!userAnswers[question.id]}>
                  Next
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
