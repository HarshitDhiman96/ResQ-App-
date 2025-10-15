"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Users, BookOpen, Target, TrendingUp, CheckCircle } from "lucide-react"

interface InstitutionOverviewProps {
  stats: {
    totalStudents: number
    activeStudents: number
    completedQuizzes: number
    totalQuizzes: number
    upcomingDrills: number
    preparednessScore: number
    safetyRating: "A" | "B" | "C" | "D"
    lastDrillDate: string
  }
}

export function InstitutionOverview({ stats }: InstitutionOverviewProps) {
  const activeRate = (stats.activeStudents / stats.totalStudents) * 100
  const quizCompletionRate = (stats.completedQuizzes / (stats.totalQuizzes * stats.totalStudents)) * 100

  const getSafetyRatingColor = (rating: string) => {
    switch (rating) {
      case "A":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "B":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      case "C":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "D":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Student Engagement</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {stats.activeStudents}/{stats.totalStudents}
          </div>
          <Progress value={activeRate} className="mt-2" />
          <p className="text-xs text-muted-foreground mt-1">{activeRate.toFixed(0)}% active this week</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Quiz Completion</CardTitle>
          <BookOpen className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{quizCompletionRate.toFixed(0)}%</div>
          <Progress value={quizCompletionRate} className="mt-2" />
          <p className="text-xs text-muted-foreground mt-1">{stats.completedQuizzes} total completions</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Preparedness Score</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-primary">{stats.preparednessScore}/100</div>
          <div className="flex items-center gap-2 mt-2">
            <Badge className={getSafetyRatingColor(stats.safetyRating)}>Grade {stats.safetyRating}</Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-1">+5 from last month</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Upcoming Drills</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-accent">{stats.upcomingDrills}</div>
          <p className="text-xs text-muted-foreground mt-1">Last drill: {stats.lastDrillDate}</p>
          <div className="flex items-center gap-1 mt-2">
            <CheckCircle className="h-3 w-3 text-green-500" />
            <span className="text-xs text-muted-foreground">All systems ready</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
