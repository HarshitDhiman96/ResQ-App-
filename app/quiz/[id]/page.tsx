"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { Navbar } from "@/components/layout/navbar"
import { QuizQuestionComponent } from "@/components/quiz/quiz-question"
import { QuizResults } from "@/components/quiz/quiz-results"
import { QuizTimer } from "@/components/quiz/quiz-timer"
import { ThemeProvider } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, BookOpen, Target, Play } from "lucide-react"
import type { Quiz, QuizAttempt, QuizProgress } from "@/types/quiz"

const mockQuizzes: Record<string, Quiz> = {
  "1": {
    id: "1",
    title: "Fire Safety Basics",
    description: "Learn essential fire safety protocols and evacuation procedures",
    category: "Fire Safety",
    difficulty: "easy",
    duration: 900, // 15 minutes
    totalPoints: 150,
    passingScore: 70,
    questions: [
      {
        id: "q1",
        question: "What is the first thing you should do when you discover a fire?",
        options: [
          "Try to put out the fire yourself",
          "Alert others and call for help",
          "Gather your belongings",
          "Take photos for insurance",
        ],
        correctAnswer: 1,
        explanation:
          "The first priority is always to alert others and call for help. This ensures everyone's safety and gets professional help on the way.",
        category: "Fire Safety",
        difficulty: "easy",
        points: 10,
      },
      {
        id: "q2",
        question: "Which type of fire extinguisher should be used for electrical fires?",
        options: ["Water-based extinguisher", "Foam extinguisher", "CO2 extinguisher", "Any available extinguisher"],
        correctAnswer: 2,
        explanation:
          "CO2 extinguishers are safe for electrical fires because they don't conduct electricity and won't cause electrocution.",
        category: "Fire Safety",
        difficulty: "medium",
        points: 15,
      },
      {
        id: "q3",
        question: "What does the acronym PASS stand for in fire extinguisher operation?",
        options: [
          "Pull, Aim, Squeeze, Sweep",
          "Push, Alert, Stop, Spray",
          "Prepare, Assess, Spray, Stop",
          "Pull, Alert, Squeeze, Stop",
        ],
        correctAnswer: 0,
        explanation:
          "PASS stands for Pull the pin, Aim at the base of the fire, Squeeze the handle, and Sweep from side to side.",
        category: "Fire Safety",
        difficulty: "medium",
        points: 15,
      },
      {
        id: "q4",
        question: "In case of a fire in a multi-story building, which direction should you evacuate?",
        options: [
          "Always go up to the roof",
          "Use the elevator for faster evacuation",
          "Go down using stairs, never use elevators",
          "Stay in your room and wait for help",
        ],
        correctAnswer: 2,
        explanation:
          "Always evacuate downward using stairs. Elevators can malfunction during fires and trap you between floors.",
        category: "Fire Safety",
        difficulty: "medium",
        points: 15,
      },
      {
        id: "q5",
        question: "If you are trapped in a room during a fire, what should you do?",
        options: [
          "Open all windows immediately",
          "Seal door cracks with wet cloth and signal for help",
          "Break down the door",
          "Hide under furniture",
        ],
        correctAnswer: 1,
        explanation:
          "Seal door cracks to prevent smoke entry, stay low, and signal for help from windows. This prevents smoke inhalation while alerting rescuers.",
        category: "Fire Safety",
        difficulty: "hard",
        points: 20,
      },
    ],
  },
  "2": {
    id: "2",
    title: "Earthquake Preparedness",
    description: "Essential knowledge for earthquake safety and response",
    category: "Earthquake",
    difficulty: "medium",
    duration: 1200, // 20 minutes
    totalPoints: 200,
    passingScore: 75,
    questions: [
      {
        id: "eq1",
        question: "During an earthquake, what is the safest action if you are indoors?",
        options: [
          "Run outside immediately",
          "Stand in a doorway",
          "Drop, Cover, and Hold On under a sturdy table",
          "Lie flat on the floor",
        ],
        correctAnswer: 2,
        explanation:
          "Drop, Cover, and Hold On is the recommended action. Get under a sturdy desk or table and protect your head and neck.",
        category: "Earthquake",
        difficulty: "easy",
        points: 15,
      },
      {
        id: "eq2",
        question: "What should you avoid during an earthquake?",
        options: [
          "Staying calm",
          "Protecting your head",
          "Standing near windows or heavy objects",
          "Taking cover under furniture",
        ],
        correctAnswer: 2,
        explanation: "Windows can shatter and heavy objects can fall during earthquakes, causing serious injuries.",
        category: "Earthquake",
        difficulty: "easy",
        points: 15,
      },
      {
        id: "eq3",
        question: "If you are outdoors during an earthquake, you should:",
        options: [
          "Run into the nearest building",
          "Stay away from buildings, trees, and power lines",
          "Lie down immediately",
          "Get into a car",
        ],
        correctAnswer: 1,
        explanation:
          "Stay in open areas away from anything that could fall on you, including buildings, trees, and power lines.",
        category: "Earthquake",
        difficulty: "medium",
        points: 20,
      },
      {
        id: "eq4",
        question: "After an earthquake stops, your first priority should be:",
        options: [
          "Check for injuries and hazards",
          "Call friends and family",
          "Clean up broken items",
          "Turn on the TV for news",
        ],
        correctAnswer: 0,
        explanation:
          "First check yourself and others for injuries, then look for hazards like gas leaks, electrical damage, or structural damage.",
        category: "Earthquake",
        difficulty: "medium",
        points: 20,
      },
      {
        id: "eq5",
        question: "What items should be in an earthquake emergency kit?",
        options: [
          "Only food and water",
          "Water, food, flashlight, radio, first aid kit, medications",
          "Just a flashlight and batteries",
          "Only important documents",
        ],
        correctAnswer: 1,
        explanation:
          "A complete emergency kit should include water (1 gallon per person per day), non-perishable food, flashlight, battery-powered radio, first aid kit, medications, and other essential supplies.",
        category: "Earthquake",
        difficulty: "medium",
        points: 25,
      },
      {
        id: "eq6",
        question: "How long should earthquake emergency supplies last?",
        options: ["24 hours", "3 days minimum", "1 week", "1 month"],
        correctAnswer: 1,
        explanation:
          "Emergency supplies should last at least 72 hours (3 days) as it may take that long for emergency services to reach you.",
        category: "Earthquake",
        difficulty: "medium",
        points: 25,
      },
    ],
  },
  "3": {
    id: "3",
    title: "Flood Safety & Response",
    description: "Critical flood safety measures and evacuation procedures",
    category: "Flood",
    difficulty: "medium",
    duration: 1000, // 16 minutes
    totalPoints: 180,
    passingScore: 70,
    questions: [
      {
        id: "fl1",
        question: "What is the most dangerous aspect of flood water?",
        options: [
          "The temperature",
          "The speed and depth - just 6 inches can knock you down",
          "The color",
          "The smell",
        ],
        correctAnswer: 1,
        explanation:
          "Just 6 inches of moving water can knock you down, and 12 inches can carry away a vehicle. Never underestimate flood water.",
        category: "Flood",
        difficulty: "easy",
        points: 15,
      },
      {
        id: "fl2",
        question: "If you encounter a flooded road while driving, you should:",
        options: [
          "Drive through quickly",
          "Test the depth with your car",
          "Turn around - don't drown",
          "Wait in your car for help",
        ],
        correctAnswer: 2,
        explanation:
          "Turn Around, Don't Drown! It's impossible to judge the depth of flood water, and roads may be washed out underneath.",
        category: "Flood",
        difficulty: "easy",
        points: 15,
      },
      {
        id: "fl3",
        question: "During a flood warning, when should you evacuate?",
        options: [
          "Only when water reaches your door",
          "As soon as authorities recommend it",
          "After you see your neighbors leave",
          "When the rain stops",
        ],
        correctAnswer: 1,
        explanation:
          "Evacuate immediately when authorities recommend it. Waiting too long can trap you in dangerous flood waters.",
        category: "Flood",
        difficulty: "medium",
        points: 20,
      },
      {
        id: "fl4",
        question: "What should you do if trapped in a building during a flood?",
        options: [
          "Go to the basement for safety",
          "Go to the highest floor and signal for help",
          "Try to swim out immediately",
          "Break windows on the ground floor",
        ],
        correctAnswer: 1,
        explanation:
          "Go to the highest floor, avoid the attic unless you have roof access, and signal for help. Never go to basements during floods.",
        category: "Flood",
        difficulty: "medium",
        points: 25,
      },
      {
        id: "fl5",
        question: "After a flood, what is the main health concern?",
        options: ["Sunburn", "Contaminated water and food", "Cold temperatures", "Loud noises"],
        correctAnswer: 1,
        explanation:
          "Flood water is often contaminated with sewage, chemicals, and debris. Avoid contact and don't consume anything that may have been contaminated.",
        category: "Flood",
        difficulty: "medium",
        points: 25,
      },
      {
        id: "fl6",
        question: "What does a Flash Flood Warning mean?",
        options: [
          "Flooding is possible in the area",
          "Flooding is already occurring or imminent",
          "There might be rain later",
          "Rivers are at normal levels",
        ],
        correctAnswer: 1,
        explanation:
          "A Flash Flood Warning means flooding is already occurring or is imminent. Take immediate action to protect life and property.",
        category: "Flood",
        difficulty: "hard",
        points: 30,
      },
    ],
  },
}

export default function QuizPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const params = useParams()
  const quizId = params.id as string

  const [quiz, setQuiz] = useState<Quiz | null>(null)
  const [quizState, setQuizState] = useState<"intro" | "active" | "results" | "review">("intro")
  const [progress, setProgress] = useState<QuizProgress>({
    currentQuestion: 0,
    answers: {},
    timeRemaining: 0,
    startTime: 0,
  })
  const [attempt, setAttempt] = useState<QuizAttempt | null>(null)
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

    // Load quiz data
    const quizData = mockQuizzes[quizId]
    if (!quizData) {
      router.push("/student")
      return
    }

    setQuiz(quizData)
    setProgress({
      currentQuestion: 0,
      answers: {},
      timeRemaining: quizData.duration,
      startTime: Date.now(),
    })
    setIsLoading(false)
  }, [isAuthenticated, user, router, quizId])

  const startQuiz = () => {
    setQuizState("active")
    setProgress((prev) => ({
      ...prev,
      startTime: Date.now(),
      timeRemaining: quiz!.duration,
    }))
  }

  const handleAnswerSelect = (answer: number) => {
    setProgress((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [quiz!.questions[prev.currentQuestion].id]: answer,
      },
    }))
  }

  const handleNext = () => {
    if (progress.currentQuestion < quiz!.questions.length - 1) {
      setProgress((prev) => ({
        ...prev,
        currentQuestion: prev.currentQuestion + 1,
      }))
    } else {
      finishQuiz()
    }
  }

  const handlePrevious = () => {
    if (progress.currentQuestion > 0) {
      setProgress((prev) => ({
        ...prev,
        currentQuestion: prev.currentQuestion - 1,
      }))
    }
  }

  const finishQuiz = () => {
    const timeSpent = Math.floor((Date.now() - progress.startTime) / 1000)
    let totalScore = 0

    quiz!.questions.forEach((question) => {
      const userAnswer = progress.answers[question.id]
      if (userAnswer === question.correctAnswer) {
        totalScore += question.points
      }
    })

    const percentage = Math.round((totalScore / quiz!.totalPoints) * 100)
    const passed = percentage >= quiz!.passingScore

    const newAttempt: QuizAttempt = {
      id: Date.now().toString(),
      quizId: quiz!.id,
      userId: user!.id,
      answers: progress.answers,
      score: totalScore,
      percentage,
      timeSpent,
      completedAt: new Date().toISOString(),
      passed,
    }

    setAttempt(newAttempt)
    setQuizState("results")
  }

  const handleTimeUp = () => {
    finishQuiz()
  }

  const handleTimeUpdate = (timeRemaining: number) => {
    setProgress((prev) => ({ ...prev, timeRemaining }))
  }

  const handleRetakeQuiz = () => {
    setQuizState("intro")
    setProgress({
      currentQuestion: 0,
      answers: {},
      timeRemaining: quiz!.duration,
      startTime: 0,
    })
    setAttempt(null)
  }

  const handleReviewAnswers = () => {
    setQuizState("review")
    setProgress((prev) => ({ ...prev, currentQuestion: 0 }))
  }

  const handleBackToDashboard = () => {
    router.push("/student")
  }

  if (isLoading) {
    return (
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading quiz...</p>
          </div>
        </div>
      </ThemeProvider>
    )
  }

  if (!quiz) {
    return (
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <div className="min-h-screen bg-background">
          <Navbar />
          <div className="container mx-auto px-4 py-6">
            <div className="text-center">
              <h1 className="text-2xl font-bold mb-4">Quiz Not Found</h1>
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
          {quizState === "active" && (
            <div className="mb-6">
              <QuizTimer duration={quiz.duration} onTimeUp={handleTimeUp} onTimeUpdate={handleTimeUpdate} />
            </div>
          )}

          {quizState === "intro" && (
            <div className="max-w-2xl mx-auto">
              <Card>
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">{quiz.title}</CardTitle>
                  <CardDescription className="text-lg">{quiz.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex justify-center gap-4">
                    <Badge variant="outline" className="text-sm">
                      <BookOpen className="mr-1 h-4 w-4" />
                      {quiz.category}
                    </Badge>
                    <Badge variant="outline" className="text-sm">
                      <Clock className="mr-1 h-4 w-4" />
                      {Math.floor(quiz.duration / 60)} minutes
                    </Badge>
                    <Badge variant="outline" className="text-sm">
                      <Target className="mr-1 h-4 w-4" />
                      {quiz.questions.length} questions
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-primary">{quiz.totalPoints}</div>
                      <div className="text-sm text-muted-foreground">Total Points</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{quiz.passingScore}%</div>
                      <div className="text-sm text-muted-foreground">Passing Score</div>
                    </div>
                  </div>

                  <div className="text-center space-y-4">
                    <p className="text-muted-foreground">
                      Test your knowledge of disaster preparedness. You need to score at least {quiz.passingScore}% to
                      pass.
                    </p>
                    <Button onClick={startQuiz} size="lg" className="w-full">
                      <Play className="mr-2 h-4 w-4" />
                      Start Quiz
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {quizState === "active" && (
            <QuizQuestionComponent
              question={quiz.questions[progress.currentQuestion]}
              questionNumber={progress.currentQuestion + 1}
              totalQuestions={quiz.questions.length}
              selectedAnswer={progress.answers[quiz.questions[progress.currentQuestion].id]}
              onAnswerSelect={handleAnswerSelect}
              onNext={handleNext}
              onPrevious={handlePrevious}
              timeRemaining={progress.timeRemaining}
            />
          )}

          {quizState === "results" && attempt && (
            <QuizResults
              quiz={quiz}
              attempt={attempt}
              onRetakeQuiz={handleRetakeQuiz}
              onReviewAnswers={handleReviewAnswers}
              onBackToDashboard={handleBackToDashboard}
            />
          )}

          {quizState === "review" && attempt && (
            <QuizQuestionComponent
              question={quiz.questions[progress.currentQuestion]}
              questionNumber={progress.currentQuestion + 1}
              totalQuestions={quiz.questions.length}
              selectedAnswer={attempt.answers[quiz.questions[progress.currentQuestion].id]}
              onAnswerSelect={() => {}}
              onNext={handleNext}
              onPrevious={handlePrevious}
              timeRemaining={0}
              showExplanation={true}
              isReview={true}
            />
          )}
        </main>
      </div>
    </ThemeProvider>
  )
}
