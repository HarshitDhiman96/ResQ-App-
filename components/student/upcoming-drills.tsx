"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin, Users, AlertTriangle } from "lucide-react"

interface Drill {
  id: string
  title: string
  type: "fire" | "earthquake" | "flood" | "general"
  date: string
  time: string
  location: string
  participants: number
  status: "upcoming" | "active" | "completed" | "cancelled"
  isVirtual: boolean
  targetInstitutes?: string[]
}

interface UpcomingDrillsProps {
  drills: Drill[]
  onJoinDrill: (drillId: string) => void
}

export function UpcomingDrills({ drills, onJoinDrill }: UpcomingDrillsProps) {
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

  const getTypeColor = (type: string) => {
    switch (type) {
      case "fire":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      case "earthquake":
        return "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300"
      case "flood":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5" />
          Upcoming Drills
        </CardTitle>
        <CardDescription>Scheduled emergency preparedness exercises</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {drills.map((drill) => (
            <div key={drill.id} className="border rounded-lg p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <h4 className="font-medium flex items-center gap-2">
                    <span>{getTypeIcon(drill.type)}</span>
                    {drill.title}
                  </h4>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {drill.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {drill.time}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Badge className={getTypeColor(drill.type)}>{drill.type}</Badge>
                  {drill.isVirtual && <Badge variant="outline">Virtual</Badge>}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {drill.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {drill.participants} participants
                  </div>
                </div>
                <Button size="sm" onClick={() => onJoinDrill(drill.id)} disabled={drill.status === "completed"}>
                  {drill.status === "active" ? "Join Now" : "Register"}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
