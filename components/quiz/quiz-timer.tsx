"use client"

import { useEffect, useState, useCallback } from "react"
import { Clock, AlertTriangle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface QuizTimerProps {
  duration: number // in seconds
  onTimeUp: () => void
  onTimeUpdate: (timeRemaining: number) => void
}

export function QuizTimer({ duration, onTimeUp, onTimeUpdate }: QuizTimerProps) {
  const [timeRemaining, setTimeRemaining] = useState(duration)

  const handleTimeUpdate = useCallback(
    (newTime: number) => {
      onTimeUpdate(newTime)
    },
    [onTimeUpdate],
  )

  const handleTimeUp = useCallback(() => {
    onTimeUp()
  }, [onTimeUp])

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        const newTime = prev - 1

        setTimeout(() => {
          handleTimeUpdate(newTime)
        }, 0)

        if (newTime <= 0) {
          clearInterval(timer)
          setTimeout(() => {
            handleTimeUp()
          }, 0)
          return 0
        }
        return newTime
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [handleTimeUpdate, handleTimeUp])

  const minutes = Math.floor(timeRemaining / 60)
  const seconds = timeRemaining % 60
  const isLowTime = timeRemaining < 300 // 5 minutes
  const isCriticalTime = timeRemaining < 60 // 1 minute

  if (isCriticalTime && timeRemaining > 0) {
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          <strong>Time almost up!</strong> {seconds} seconds remaining
        </AlertDescription>
      </Alert>
    )
  }

  if (isLowTime) {
    return (
      <Alert>
        <Clock className="h-4 w-4" />
        <AlertDescription>
          <strong>5 minutes remaining!</strong> Make sure to complete all questions.
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
      <Clock className="h-4 w-4" />
      <span>
        {minutes}:{seconds.toString().padStart(2, "0")} remaining
      </span>
    </div>
  )
}
