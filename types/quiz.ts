export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  category: string
  difficulty: "easy" | "medium" | "hard"
  points: number
}

export interface Quiz {
  id: string
  title: string
  description: string
  category: string
  difficulty: "easy" | "medium" | "hard"
  duration: number
  questions: QuizQuestion[]
  totalPoints: number
  passingScore: number
}

export interface QuizAttempt {
  id: string
  quizId: string
  userId: string
  answers: Record<string, number>
  score: number
  percentage: number
  timeSpent: number
  completedAt: string
  passed: boolean
}

export interface QuizProgress {
  currentQuestion: number
  answers: Record<string, number>
  timeRemaining: number
  startTime: number
}
