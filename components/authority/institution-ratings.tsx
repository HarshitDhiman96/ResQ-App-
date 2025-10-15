"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { MapPin, Users, Calendar, ExternalLink, AlertTriangle } from "lucide-react"

interface Institution {
  id: string
  name: string
  location: string
  type: "school" | "college" | "university"
  students: number
  preparednessScore: number
  safetyGrade: "A" | "B" | "C" | "D"
  lastDrill: string
  criticalIssues: number
  status: "compliant" | "warning" | "critical"
}

interface InstitutionRatingsProps {
  institutions: Institution[]
  onViewDetails: (institutionId: string) => void
  onScheduleMassDrill: () => void
}

export function InstitutionRatings({ institutions, onViewDetails, onScheduleMassDrill }: InstitutionRatingsProps) {
  const getGradeColor = (grade: string) => {
    switch (grade) {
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "compliant":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "warning":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "critical":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "school":
        return "🏫"
      case "college":
        return "🏛️"
      case "university":
        return "🎓"
      default:
        return "🏢"
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Institution Ratings</CardTitle>
            <CardDescription>Monitor preparedness scores across all institutions in your region</CardDescription>
          </div>
          <Button onClick={onScheduleMassDrill}>
            <Calendar className="mr-2 h-4 w-4" />
            Schedule Mass Drill
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {institutions.map((institution) => (
            <div key={institution.id} className="border rounded-lg p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{getTypeIcon(institution.type)}</span>
                    <h4 className="font-medium">{institution.name}</h4>
                    <Badge className={getStatusColor(institution.status)}>{institution.status}</Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {institution.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {institution.students.toLocaleString()} students
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      Last drill: {institution.lastDrill}
                    </div>
                  </div>
                  {institution.criticalIssues > 0 && (
                    <div className="flex items-center gap-1 text-sm text-destructive">
                      <AlertTriangle className="h-4 w-4" />
                      {institution.criticalIssues} critical issues requiring attention
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-2xl font-bold text-primary">{institution.preparednessScore}</span>
                      <Badge className={getGradeColor(institution.safetyGrade)}>Grade {institution.safetyGrade}</Badge>
                    </div>
                    <Progress value={institution.preparednessScore} className="w-24" />
                  </div>
                  <Button size="sm" variant="outline" onClick={() => onViewDetails(institution.id)}>
                    <ExternalLink className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
