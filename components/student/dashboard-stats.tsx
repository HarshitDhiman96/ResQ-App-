"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, Target, Clock, Award } from "lucide-react"

interface DashboardStatsProps {
  stats: {
    totalQuizzes: number
    completedQuizzes: number
    totalPoints: number
    currentStreak: number
    badges: string[]
    nextDrill: string
  }
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  const completionRate = (stats.completedQuizzes / stats.totalQuizzes) * 100

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Quiz Progress</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {stats.completedQuizzes}/{stats.totalQuizzes}
          </div>
          <Progress value={completionRate} className="mt-2" />
          <p className="text-xs text-muted-foreground mt-1">{completionRate.toFixed(0)}% completed</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Points</CardTitle>
          <Trophy className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{stats.totalPoints}</div>
          <p className="text-xs text-muted-foreground">+25 from last quiz</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
          <Clock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{stats.currentStreak}</div>
          <p className="text-xs text-muted-foreground">days in a row</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Badges Earned</CardTitle>
          <Award className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.badges.length}</div>
          <div className="flex flex-wrap gap-1 mt-2">
            {stats.badges.slice(0, 2).map((badge, index) => (
              <Badge key={index} variant="secondary" className="text-xs max-w-[90px] truncate" title={badge}>
                {badge}
              </Badge>
            ))}
            {stats.badges.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{stats.badges.length - 2} more
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
