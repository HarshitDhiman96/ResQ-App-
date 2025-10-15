"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Building, Users, AlertTriangle, TrendingUp } from "lucide-react"

interface RegionalOverviewProps {
  stats: {
    totalInstitutions: number
    activeInstitutions: number
    totalStudents: number
    averagePreparedness: number
    criticalAlerts: number
    scheduledDrills: number
    regionCoverage: number
    lastUpdate: string
  }
}

export function RegionalOverview({ stats }: RegionalOverviewProps) {
  const institutionActiveRate = (stats.activeInstitutions / stats.totalInstitutions) * 100

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Institutions</CardTitle>
          <Building className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {stats.activeInstitutions}/{stats.totalInstitutions}
          </div>
          <Progress value={institutionActiveRate} className="mt-2" />
          <p className="text-xs text-muted-foreground mt-1">{institutionActiveRate.toFixed(0)}% active</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Students</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalStudents.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">Across all institutions</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avg Preparedness</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-primary">{stats.averagePreparedness}/100</div>
          <Progress value={stats.averagePreparedness} className="mt-2" />
          <p className="text-xs text-muted-foreground mt-1">Regional average</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
          <AlertTriangle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-destructive">{stats.criticalAlerts}</div>
          <div className="flex items-center gap-2 mt-2">
            <Badge variant="destructive" className="text-xs">
              Requires Action
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-1">Last update: {stats.lastUpdate}</p>
        </CardContent>
      </Card>
    </div>
  )
}
