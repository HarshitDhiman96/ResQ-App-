"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Trophy, Medal, Award } from "lucide-react"
import { getAvatarUrl, getInitials } from "@/lib/avatar-utils"

interface LeaderboardEntry {
  id: string
  name: string
  points: number
  rank: number
  avatar?: string
  badges: number
}

interface LeaderboardProps {
  entries: LeaderboardEntry[]
  currentUserId: string
}

export function Leaderboard({ entries, currentUserId }: LeaderboardProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />
      default:
        return <span className="text-sm font-bold text-muted-foreground">#{rank}</span>
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Leaderboard</CardTitle>
        <CardDescription>Top performers in your institution</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {entries.map((entry) => (
            <div
              key={entry.id}
              className={`flex items-center justify-between p-3 rounded-lg border ${
                entry.id === currentUserId ? "bg-primary/5 border-primary/20" : "bg-muted/30"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8">{getRankIcon(entry.rank)}</div>
                <Avatar className="h-8 w-8">
                  <AvatarImage 
                    src={getAvatarUrl({ name: entry.name, avatar: entry.avatar }, 32)} 
                    alt={entry.name}
                    onError={(e) => {
                      // Fallback to generated avatar on error
                      const target = e.target as HTMLImageElement
                      target.src = getAvatarUrl({ name: entry.name }, 32)
                    }}
                  />
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold text-xs">
                    {getInitials(entry.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-sm">
                    {entry.name}
                    {entry.id === currentUserId && (
                      <Badge variant="secondary" className="ml-2 text-xs">
                        You
                      </Badge>
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground">{entry.badges} badges earned</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-foreground">{entry.points}</p>
                <p className="text-xs text-muted-foreground">points</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
