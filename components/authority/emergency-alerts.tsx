"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { AlertTriangle, Send, Clock, MapPin, Users, Plus } from "lucide-react"

interface Alert {
  id: string
  title: string
  message: string
  severity: "low" | "medium" | "high" | "critical"
  type: "weather" | "earthquake" | "flood" | "fire" | "general"
  region: string
  targetInstitutions: number
  sentAt: string
  status: "active" | "resolved" | "expired"
}

interface EmergencyAlertsProps {
  alerts: Alert[]
  onSendAlert: (alert: Omit<Alert, "id" | "sentAt" | "status">) => void
  onResolveAlert: (alertId: string) => void
}

export function EmergencyAlerts({ alerts, onSendAlert, onResolveAlert }: EmergencyAlertsProps) {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newAlert, setNewAlert] = useState({
    title: "",
    message: "",
    severity: "medium" as const,
    type: "general" as const,
    region: "",
    targetInstitutions: 0,
  })

  const handleSendAlert = () => {
    onSendAlert(newAlert)
    setNewAlert({
      title: "",
      message: "",
      severity: "medium",
      type: "general",
      region: "",
      targetInstitutions: 0,
    })
    setIsCreateDialogOpen(false)
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "high":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300"
      case "critical":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "weather":
        return "🌩️"
      case "earthquake":
        return "🌍"
      case "flood":
        return "🌊"
      case "fire":
        return "🔥"
      default:
        return "⚠️"
    }
  }

  const activeAlerts = alerts.filter((alert) => alert.status === "active")
  const recentAlerts = alerts.filter((alert) => alert.status !== "active").slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Active Alerts */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                Active Emergency Alerts
              </CardTitle>
              <CardDescription>Currently active alerts requiring attention</CardDescription>
            </div>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Send Alert
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Send Emergency Alert</DialogTitle>
                  <DialogDescription>
                    Create and send an emergency alert to institutions in your region
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="title">Alert Title</Label>
                    <Input
                      id="title"
                      value={newAlert.title}
                      onChange={(e) => setNewAlert({ ...newAlert, title: e.target.value })}
                      placeholder="Heavy Rainfall Warning"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="grid gap-2">
                      <Label htmlFor="severity">Severity</Label>
                      <Select
                        value={newAlert.severity}
                        onValueChange={(value: any) => setNewAlert({ ...newAlert, severity: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="critical">Critical</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="type">Alert Type</Label>
                      <Select
                        value={newAlert.type}
                        onValueChange={(value: any) => setNewAlert({ ...newAlert, type: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="weather">Weather</SelectItem>
                          <SelectItem value="earthquake">Earthquake</SelectItem>
                          <SelectItem value="flood">Flood</SelectItem>
                          <SelectItem value="fire">Fire</SelectItem>
                          <SelectItem value="general">General</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="region">Target Region</Label>
                    <Input
                      id="region"
                      value={newAlert.region}
                      onChange={(e) => setNewAlert({ ...newAlert, region: e.target.value })}
                      placeholder="Delhi NCR"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="message">Alert Message</Label>
                    <Textarea
                      id="message"
                      value={newAlert.message}
                      onChange={(e) => setNewAlert({ ...newAlert, message: e.target.value })}
                      placeholder="Detailed alert message with instructions..."
                      rows={4}
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSendAlert}>
                    <Send className="mr-2 h-4 w-4" />
                    Send Alert
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {activeAlerts.length > 0 ? (
            <div className="space-y-4">
              {activeAlerts.map((alert) => (
                <div key={alert.id} className="border rounded-lg p-4 space-y-3 bg-destructive/5">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{getTypeIcon(alert.type)}</span>
                        <h4 className="font-medium">{alert.title}</h4>
                        <Badge className={getSeverityColor(alert.severity)}>{alert.severity}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{alert.message}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {alert.region}
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {alert.targetInstitutions} institutions
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {alert.sentAt}
                        </div>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" onClick={() => onResolveAlert(alert.id)}>
                      Resolve
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <AlertTriangle className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No active emergency alerts</p>
              <p className="text-sm">All clear in your region</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Alerts */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Alert History</CardTitle>
          <CardDescription>Previously sent alerts and their resolution status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-sm">{getTypeIcon(alert.type)}</span>
                  <div>
                    <p className="font-medium text-sm">{alert.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {alert.region} • {alert.sentAt}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getSeverityColor(alert.severity)}>{alert.severity}</Badge>
                  <Badge variant={alert.status === "resolved" ? "default" : "secondary"}>{alert.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
