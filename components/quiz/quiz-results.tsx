"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, Target, RotateCcw, Home, Share } from "lucide-react"
import type { Quiz, QuizAttempt } from "@/types/quiz"

interface QuizResultsProps {
  quiz: Quiz
  attempt: QuizAttempt
  onRetakeQuiz: () => void
  onReviewAnswers: () => void
  onBackToDashboard: () => void
}

export function QuizResults({ quiz, attempt, onRetakeQuiz, onReviewAnswers, onBackToDashboard }: QuizResultsProps) {
  const getGradeColor = (percentage: number) => {
    if (percentage >= 90) return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
    if (percentage >= 80) return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
    if (percentage >= 70) return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
    return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
  }

  const getGrade = (percentage: number) => {
    if (percentage >= 90) return "A"
    if (percentage >= 80) return "B"
    if (percentage >= 70) return "C"
    return "D"
  }

  const getPerformanceMessage = (percentage: number, passed: boolean) => {
    if (percentage >= 90) return "Outstanding! You're well-prepared for emergencies."
    if (percentage >= 80) return "Great job! You have a solid understanding of disaster preparedness."
    if (percentage >= 70) return "Good work! Consider reviewing some topics to improve further."
    if (passed) return "You passed! Keep practicing to build confidence."
    return "Don't worry! Review the material and try again."
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}m ${remainingSeconds}s`
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Results Header */}
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          {attempt.passed ? (
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <Trophy className="h-10 w-10 text-green-600" />
            </div>
          ) : (
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
              <Target className="h-10 w-10 text-red-600" />
            </div>
          )}
        </div>
        <div>
          <h1 className="text-3xl font-bold">{attempt.passed ? "Congratulations!" : "Quiz Complete"}</h1>
          <p className="text-muted-foreground text-lg">{getPerformanceMessage(attempt.percentage, attempt.passed)}</p>
        </div>
      </div>

      {/* Score Card */}
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">{quiz.title}</CardTitle>
          <CardDescription>{quiz.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Score Display */}
          <div className="text-center space-y-4">
            <div className="space-y-2">
              <div className="text-6xl font-bold text-primary">{attempt.percentage}%</div>
              <Badge className={getGradeColor(attempt.percentage)} size="lg">
                Grade {getGrade(attempt.percentage)}
              </Badge>
            </div>
            <Progress value={attempt.percentage} className="h-4" />
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center space-y-1">
              <div className="text-2xl font-bold text-primary">{attempt.score}</div>
              <div className="text-sm text-muted-foreground">Points Earned</div>
            </div>
            <div className="text-center space-y-1">
              <div className="text-2xl font-bold">{quiz.totalPoints}</div>
              <div className="text-sm text-muted-foreground">Total Points</div>
            </div>
            <div className="text-center space-y-1">
              <div className="text-2xl font-bold">{Object.keys(attempt.answers).length}</div>
              <div className="text-sm text-muted-foreground">Questions</div>
            </div>
            <div className="text-center space-y-1">
              <div className="text-2xl font-bold">{formatTime(attempt.timeSpent)}</div>
              <div className="text-sm text-muted-foreground">Time Taken</div>
            </div>
          </div>

          {/* Pass/Fail Status */}
          <div className="text-center p-4 rounded-lg bg-muted">
            <div className="flex items-center justify-center gap-2 mb-2">
              {attempt.passed ? (
                <Trophy className="h-5 w-5 text-green-600" />
              ) : (
                <Target className="h-5 w-5 text-red-600" />
              )}
              <span className="font-medium">
                {attempt.passed ? "Passed" : "Not Passed"} (Required: {quiz.passingScore}%)
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              {attempt.passed
                ? "You've successfully completed this quiz!"
                : `You need ${quiz.passingScore}% to pass. Keep practicing!`}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button onClick={onReviewAnswers} variant="outline" className="flex items-center gap-2 bg-transparent">
          <Target className="h-4 w-4" />
          Review Answers
        </Button>
        <Button onClick={onRetakeQuiz} variant="outline" className="flex items-center gap-2 bg-transparent">
          <RotateCcw className="h-4 w-4" />
          Retake Quiz
        </Button>
        <Button onClick={onBackToDashboard} className="flex items-center gap-2">
          <Home className="h-4 w-4" />
          Back to Dashboard
        </Button>
      </div>

      {/* Share Results */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Share Your Achievement</CardTitle>
          <CardDescription>Let others know about your disaster preparedness knowledge!</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" className="w-full bg-transparent">
            <Share className="mr-2 h-4 w-4" />
            Share Results
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
