"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertTriangle, Bell, X, MapPin, Clock } from "lucide-react"

interface AlertNotification {
  id: string
  title: string
  description: string
  timestamp: string
  targetAudience: string[]
}

interface AlertNotificationsProps {
  alerts: AlertNotification[]
  onAlertClick: (alertId: string) => void
  showAll?: boolean
}

export function AlertNotifications({ alerts, onAlertClick, showAll = false }: AlertNotificationsProps) {
  const displayAlerts = showAll ? alerts : alerts.slice(0, 3)

  const getSeverityColor = (index: number) => {
    const severities = [
      "border-red-200 bg-red-50 text-red-900 dark:border-red-700 dark:bg-red-900/20 dark:text-red-200",
      "border-yellow-200 bg-yellow-50 text-yellow-900 dark:border-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-200",
      "border-blue-200 bg-blue-50 text-blue-900 dark:border-blue-700 dark:bg-blue-900/20 dark:text-blue-200",
    ]
    return severities[index % 3]
  }

  const getSeverityIcon = (index: number) => {
    if (index === 0) return <AlertTriangle className="h-4 w-4 text-red-500 dark:text-red-400" />
    if (index === 1) return <AlertTriangle className="h-4 w-4 text-yellow-500 dark:text-yellow-400" />
    return <Bell className="h-4 w-4 text-blue-500 dark:text-blue-400" />
  }

  if (displayAlerts.length === 0) {
    return (
      <Card>
        <CardContent className="py-6">
          <div className="text-center text-muted-foreground">
            <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p>No active alerts at this time</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-primary" />
          Emergency Alerts
        </CardTitle>
        <CardDescription>Important safety notifications for your region</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {displayAlerts.map((alert, index) => (
          <Alert key={alert.id} className={getSeverityColor(index)}>
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3 flex-1">
                {getSeverityIcon(index)}
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-sm text-foreground">{alert.title}</h4>
                    <Badge variant="outline" className="text-xs">
                      {index === 0 ? "High" : index === 1 ? "Medium" : "Low"}
                    </Badge>
                  </div>
                  <AlertDescription className="text-sm opacity-90 text-foreground/80">
                    {alert.description}
                  </AlertDescription>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      Mumbai Region
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {new Date(alert.timestamp).toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => onAlertClick(alert.id)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </Alert>
        ))}
      </CardContent>
    </Card>
  )
}
