"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Trophy, Target, Clock } from "lucide-react"

interface Activity {
  id: string
  type: "quiz_completed" | "badge_earned" | "drill_participated" | "streak_milestone"
  title: string
  description: string
  timestamp: string
  points?: number
  badge?: string
}

interface RecentActivityProps {
  activities: Activity[]
}

export function RecentActivity({ activities }: RecentActivityProps) {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case "quiz_completed":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "badge_earned":
        return <Trophy className="h-4 w-4 text-yellow-500" />
      case "drill_participated":
        return <Target className="h-4 w-4 text-blue-500" />
      case "streak_milestone":
        return <Clock className="h-4 w-4 text-purple-500" />
      default:
        return <CheckCircle className="h-4 w-4 text-gray-500" />
    }
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours}h ago`
    return `${Math.floor(diffInHours / 24)}d ago`
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Your latest achievements and progress</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
              <div className="mt-0.5">{getActivityIcon(activity.type)}</div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-sm">{activity.title}</h4>
                  <span className="text-xs text-muted-foreground">{formatTimestamp(activity.timestamp)}</span>
                </div>
                <p className="text-sm text-muted-foreground">{activity.description}</p>
                <div className="flex items-center gap-2">
                  {activity.points && (
                    <Badge variant="secondary" className="text-xs">
                      +{activity.points} points
                    </Badge>
                  )}
                  {activity.badge && (
                    <Badge variant="outline" className="text-xs truncate max-w-[120px]" title={activity.badge}>
                      {activity.badge}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
