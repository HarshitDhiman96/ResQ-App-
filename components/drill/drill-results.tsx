"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, Target, RotateCcw, Home, Share, CheckCircle, XCircle } from "lucide-react"
import type { VirtualDrill, DrillParticipation } from "@/types/drill"

interface DrillResultsProps {
  drill: VirtualDrill
  participation: DrillParticipation
  onRetakeDrill: () => void
  onBackToDashboard: () => void
}

export function DrillResults({ drill, participation, onRetakeDrill, onBackToDashboard }: DrillResultsProps) {
  const percentage = Math.round((participation.score / drill.totalPoints) * 100)
  const passed = percentage >= drill.passingScore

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
    if (percentage >= 90) return "Excellent! You're well-prepared for this type of emergency."
    if (percentage >= 80) return "Great job! You handled the emergency situation well."
    if (percentage >= 70) return "Good work! Consider reviewing some emergency procedures."
    if (passed) return "You passed! Keep practicing to improve your emergency response."
    return "Keep practicing! Emergency preparedness requires regular training."
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}m ${remainingSeconds}s`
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

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Results Header */}
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          {passed ? (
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
          <h1 className="text-3xl font-bold">{passed ? "Drill Completed Successfully!" : "Drill Complete"}</h1>
          <p className="text-muted-foreground text-lg">{getPerformanceMessage(percentage, passed)}</p>
        </div>
      </div>

      {/* Score Card */}
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl flex items-center justify-center gap-2">
            <span className="text-2xl">{getTypeIcon(drill.type)}</span>
            {drill.title}
          </CardTitle>
          <CardDescription>{drill.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Score Display */}
          <div className="text-center space-y-4">
            <div className="space-y-2">
              <div className="text-6xl font-bold text-primary">{percentage}%</div>
              <Badge className={getGradeColor(percentage)} size="lg">
                Grade {getGrade(percentage)}
              </Badge>
            </div>
            <Progress value={percentage} className="h-4" />
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center space-y-1">
              <div className="text-2xl font-bold text-primary">{participation.score}</div>
              <div className="text-sm text-muted-foreground">Points Earned</div>
            </div>
            <div className="text-center space-y-1">
              <div className="text-2xl font-bold">{drill.totalPoints}</div>
              <div className="text-sm text-muted-foreground">Total Points</div>
            </div>
            <div className="text-center space-y-1">
              <div className="text-2xl font-bold">{drill.steps.length}</div>
              <div className="text-sm text-muted-foreground">Steps</div>
            </div>
            <div className="text-center space-y-1">
              <div className="text-2xl font-bold">{formatTime(participation.timeSpent)}</div>
              <div className="text-sm text-muted-foreground">Time Taken</div>
            </div>
          </div>

          {/* Pass/Fail Status */}
          <div className="text-center p-4 rounded-lg bg-muted">
            <div className="flex items-center justify-center gap-2 mb-2">
              {passed ? (
                <CheckCircle className="h-5 w-5 text-green-600" />
              ) : (
                <XCircle className="h-5 w-5 text-red-600" />
              )}
              <span className="font-medium">
                {passed ? "Drill Passed" : "Drill Not Passed"} (Required: {drill.passingScore}%)
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              {passed
                ? "You've successfully completed this emergency drill!"
                : `You need ${drill.passingScore}% to pass. Practice makes perfect!`}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Performance Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Breakdown</CardTitle>
          <CardDescription>See how you performed on each step</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {drill.steps.map((step, index) => {
              const response = participation.responses[step.id]
              const isCorrect = response?.isCorrect || response?.actionCompleted || response?.acknowledged

              return (
                <div key={step.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    {isCorrect ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500" />
                    )}
                    <div>
                      <p className="font-medium text-sm">
                        Step {index + 1}: {step.title}
                      </p>
                      <p className="text-xs text-muted-foreground">{step.type}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-sm">
                      {response?.points || 0}/{step.points}
                    </p>
                    <p className="text-xs text-muted-foreground">points</p>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button onClick={onRetakeDrill} variant="outline" className="flex items-center gap-2 bg-transparent">
          <RotateCcw className="h-4 w-4" />
          Retake Drill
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
          <CardDescription>Let others know about your emergency preparedness training!</CardDescription>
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
