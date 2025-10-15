"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Clock, Users, CheckCircle, Play } from "lucide-react"

interface QuizCardProps {
  quiz: {
    id: string
    title: string
    description: string
    category: string
    difficulty: "easy" | "medium" | "hard"
    duration: number
    questions: number
    completed: boolean
    score?: number
    participants: number
  }
  onStartQuiz: (quizId: string) => void
}

export function QuizCard({ quiz, onStartQuiz }: QuizCardProps) {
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

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg">{quiz.title}</CardTitle>
            <CardDescription>{quiz.description}</CardDescription>
          </div>
          {quiz.completed && <CheckCircle className="h-5 w-5 text-green-500" />}
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline">{quiz.category}</Badge>
          <Badge className={getDifficultyColor(quiz.difficulty)}>{quiz.difficulty}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {quiz.duration} min
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                {quiz.participants} participants
              </div>
            </div>
            <span>{quiz.questions} questions</span>
          </div>

          {quiz.completed && quiz.score !== undefined && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Your Score</span>
                <span className="font-medium">{quiz.score}%</span>
              </div>
              <Progress value={quiz.score} className="h-2" />
            </div>
          )}

          <Button
            onClick={() => onStartQuiz(quiz.id)}
            className="w-full"
            variant={quiz.completed ? "outline" : "default"}
          >
            <Play className="mr-2 h-4 w-4" />
            {quiz.completed ? "Retake Quiz" : "Start Quiz"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
