"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Clock, CheckCircle, AlertTriangle, Info } from "lucide-react"
import type { DrillStep } from "@/types/drill"

interface DrillStepProps {
  step: DrillStep
  stepNumber: number
  totalSteps: number
  onStepComplete: (response: any) => void
  onNext: () => void
  timeRemaining?: number
}

export function DrillStepComponent({
  step,
  stepNumber,
  totalSteps,
  onStepComplete,
  onNext,
  timeRemaining,
}: DrillStepProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [actionCompleted, setActionCompleted] = useState(false)
  const [showFeedback, setShowFeedback] = useState(false)

  const progress = (stepNumber / totalSteps) * 100

  const getStepIcon = (type: string) => {
    switch (type) {
      case "action":
        return <CheckCircle className="h-5 w-5 text-blue-500" />
      case "decision":
        return <AlertTriangle className="h-5 w-5 text-orange-500" />
      case "information":
        return <Info className="h-5 w-5 text-green-500" />
      default:
        return <Info className="h-5 w-5 text-gray-500" />
    }
  }

  const getStepTypeLabel = (type: string) => {
    switch (type) {
      case "action":
        return "Action Required"
      case "decision":
        return "Make a Decision"
      case "information":
        return "Information"
      default:
        return "Step"
    }
  }

  const handleOptionSelect = (optionIndex: number) => {
    setSelectedOption(optionIndex)
    const isCorrect = step.correctOption !== undefined ? optionIndex === step.correctOption : true
    const response = {
      stepId: step.id,
      selectedOption: optionIndex,
      isCorrect,
      points: isCorrect ? step.points : 0,
      timeSpent: step.timeLimit ? step.timeLimit - (timeRemaining || 0) : 0,
    }
    onStepComplete(response)
    setShowFeedback(true)
  }

  const handleActionComplete = () => {
    setActionCompleted(true)
    const response = {
      stepId: step.id,
      actionCompleted: true,
      points: step.points,
      timeSpent: step.timeLimit ? step.timeLimit - (timeRemaining || 0) : 0,
    }
    onStepComplete(response)
    setShowFeedback(true)
  }

  const handleInformationAcknowledge = () => {
    const response = {
      stepId: step.id,
      acknowledged: true,
      points: step.points,
      timeSpent: 0,
    }
    onStepComplete(response)
    onNext()
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold">
            Step {stepNumber} of {totalSteps}
          </h2>
          <div className="flex items-center gap-2">
            {getStepIcon(step.type)}
            <Badge variant="outline">{getStepTypeLabel(step.type)}</Badge>
            <Badge variant="secondary">{step.points} points</Badge>
          </div>
        </div>
        {timeRemaining !== undefined && (
          <div className="flex items-center gap-2 text-lg font-mono">
            <Clock className="h-5 w-5" />
            <span className={timeRemaining < 10 ? "text-destructive" : ""}>{formatTime(timeRemaining)}</span>
          </div>
        )}
      </div>

      {/* Progress */}
      <div className="space-y-2">
        <Progress value={progress} className="h-2" />
        <p className="text-sm text-muted-foreground text-center">{progress.toFixed(0)}% completed</p>
      </div>

      {/* Step Content */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl leading-relaxed">{step.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-muted-foreground leading-relaxed">{step.description}</p>

          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>{step.instruction}</AlertDescription>
          </Alert>

          {/* Step Type Specific Content */}
          {step.type === "information" && (
            <div className="text-center">
              <Button onClick={handleInformationAcknowledge} size="lg">
                I Understand
              </Button>
            </div>
          )}

          {step.type === "action" && !showFeedback && (
            <div className="text-center">
              <Button onClick={handleActionComplete} size="lg" disabled={actionCompleted}>
                {actionCompleted ? "Action Completed" : "Complete Action"}
              </Button>
            </div>
          )}

          {step.type === "decision" && step.options && !showFeedback && (
            <div className="space-y-3">
              <h4 className="font-medium">Choose the best response:</h4>
              {step.options.map((option, index) => (
                <Button
                  key={index}
                  variant={selectedOption === index ? "default" : "outline"}
                  className="w-full justify-start text-left h-auto p-4"
                  onClick={() => handleOptionSelect(index)}
                  disabled={selectedOption !== null}
                >
                  <div className="flex items-center gap-3 w-full">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-medium">
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span className="flex-1">{option}</span>
                  </div>
                </Button>
              ))}
            </div>
          )}

          {/* Feedback */}
          {showFeedback && step.type !== "information" && (
            <div className="space-y-4">
              <Alert
                variant={selectedOption === step.correctOption || step.type === "action" ? "default" : "destructive"}
              >
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  {step.type === "action"
                    ? "Great job! You completed the action successfully."
                    : selectedOption === step.correctOption
                      ? "Correct! You made the right decision."
                      : "That's not the best choice. In a real emergency, this could be dangerous."}
                </AlertDescription>
              </Alert>

              <div className="text-center">
                <Button onClick={onNext} size="lg">
                  {stepNumber === totalSteps ? "Complete Drill" : "Next Step"}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
