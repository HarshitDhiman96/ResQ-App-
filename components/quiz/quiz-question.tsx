"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Clock, CheckCircle, XCircle } from "lucide-react"
import type { QuizQuestion } from "@/types/quiz"

interface QuizQuestionProps {
  question: QuizQuestion
  questionNumber: number
  totalQuestions: number
  selectedAnswer?: number
  onAnswerSelect: (answer: number) => void
  onNext: () => void
  onPrevious: () => void
  timeRemaining: number
  showExplanation?: boolean
  isReview?: boolean
}

export function QuizQuestionComponent({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onAnswerSelect,
  onNext,
  onPrevious,
  timeRemaining,
  showExplanation = false,
  isReview = false,
}: QuizQuestionProps) {
  const progress = (questionNumber / totalQuestions) * 100
  const minutes = Math.floor(timeRemaining / 60)
  const seconds = timeRemaining % 60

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

  const formatTime = (time: number) => {
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold">
            Question {questionNumber} of {totalQuestions}
          </h2>
          <div className="flex items-center gap-2">
            <Badge className={getDifficultyColor(question.difficulty)}>{question.difficulty}</Badge>
            <Badge variant="outline">{question.category}</Badge>
            <Badge variant="secondary">{question.points} points</Badge>
          </div>
        </div>
        {!isReview && (
          <div className="flex items-center gap-2 text-lg font-mono">
            <Clock className="h-5 w-5" />
            <span className={timeRemaining < 60 ? "text-destructive" : ""}>{formatTime(timeRemaining)}</span>
          </div>
        )}
      </div>

      {/* Progress */}
      <div className="space-y-2">
        <Progress value={progress} className="h-2" />
        <p className="text-sm text-muted-foreground text-center">{progress.toFixed(0)}% completed</p>
      </div>

      {/* Question Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl leading-relaxed">{question.question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Options */}
          <div className="space-y-3">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index
              const isCorrect = index === question.correctAnswer
              const showCorrectness = showExplanation || isReview

              let buttonVariant: "default" | "outline" | "secondary" = "outline"
              let buttonClass = ""

              if (showCorrectness) {
                if (isCorrect) {
                  buttonVariant = "default"
                  buttonClass = "bg-green-500 hover:bg-green-600 text-white border-green-500"
                } else if (isSelected && !isCorrect) {
                  buttonVariant = "outline"
                  buttonClass = "bg-red-50 border-red-500 text-red-700 hover:bg-red-100"
                }
              } else if (isSelected) {
                buttonVariant = "default"
              }

              return (
                <Button
                  key={index}
                  variant={buttonVariant}
                  className={`w-full justify-start text-left h-auto p-4 ${buttonClass}`}
                  onClick={() => !isReview && onAnswerSelect(index)}
                  disabled={isReview}
                >
                  <div className="flex items-center gap-3 w-full">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-medium">
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span className="flex-1">{option}</span>
                    {showCorrectness && isCorrect && <CheckCircle className="h-5 w-5 text-green-600" />}
                    {showCorrectness && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-red-600" />}
                  </div>
                </Button>
              )
            })}
          </div>

          {/* Explanation */}
          {showExplanation && (
            <div className="mt-6 p-4 bg-muted rounded-lg">
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                Explanation
              </h4>
              <p className="text-sm text-muted-foreground">{question.explanation}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrevious} disabled={questionNumber === 1}>
          Previous
        </Button>
        <Button onClick={onNext} disabled={!isReview && selectedAnswer === undefined}>
          {questionNumber === totalQuestions ? "Finish Quiz" : "Next"}
        </Button>
      </div>
    </div>
  )
}
