"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Users, Calendar, Phone, Mail, AlertTriangle, CheckCircle, Upload } from "lucide-react"

interface Institute {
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
  contactPerson?: string
  phone?: string
  email?: string
  coordinates?: { lat: number; lng: number }
  safetyImages?: Array<{
    id: string
    url: string
    analysis: string
    score: number
    uploadedAt: string
  }>
}

interface InstituteDetailsModalProps {
  institute: Institute | null
  isOpen: boolean
  onClose: () => void
}

export function InstituteDetailsModal({ institute, isOpen, onClose }: InstituteDetailsModalProps) {
  const [activeTab, setActiveTab] = useState("overview")

  if (!institute) return null

  const mockDrillHistory = [
    { id: "1", type: "Fire", date: "Dec 1, 2024", participants: 1180, score: 92, status: "completed" },
    { id: "2", type: "Earthquake", date: "Nov 15, 2024", participants: 1150, score: 88, status: "completed" },
    { id: "3", type: "Flood", date: "Oct 28, 2024", participants: 1200, score: 85, status: "completed" },
  ]

  const mockSafetyImages = [
    {
      id: "1",
      url: "/red-fire-extinguisher.png",
      analysis: "Fire extinguisher properly mounted and accessible. Last inspection date visible.",
      score: 95,
      uploadedAt: "2024-12-01",
    },
    {
      id: "2",
      url: "/emergency-exit-sign.jpg",
      analysis: "Emergency exit signs clearly visible with proper lighting. Exit path unobstructed.",
      score: 90,
      uploadedAt: "2024-11-28",
    },
  ]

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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="text-lg">
              {institute.type === "school" ? "🏫" : institute.type === "college" ? "🏛️" : "🎓"}
            </span>
            {institute.name}
          </DialogTitle>
          <DialogDescription>Detailed safety assessment and preparedness information</DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="drills">Drill History</TabsTrigger>
            <TabsTrigger value="safety">Safety Images</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Preparedness Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center space-y-2">
                    <div className="text-3xl font-bold text-primary">{institute.preparednessScore}</div>
                    <Badge className={getStatusColor(institute.status)}>
                      Grade {institute.safetyGrade} - {institute.status}
                    </Badge>
                    <Progress value={institute.preparednessScore} className="mt-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{institute.students.toLocaleString()} students</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{institute.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Last drill: {institute.lastDrill}</span>
                  </div>
                  {institute.criticalIssues > 0 && (
                    <div className="flex items-center gap-2 text-destructive">
                      <AlertTriangle className="h-4 w-4" />
                      <span className="text-sm">{institute.criticalIssues} critical issues</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="drills" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Drill History</CardTitle>
                <CardDescription>Performance in emergency drills over the past 3 months</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockDrillHistory.map((drill) => (
                    <div key={drill.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <div>
                          <p className="font-medium text-sm">{drill.type} Drill</p>
                          <p className="text-xs text-muted-foreground">{drill.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-sm">{drill.score}% Score</p>
                        <p className="text-xs text-muted-foreground">{drill.participants} participants</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="safety" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>AI Safety Analysis</CardTitle>
                    <CardDescription>Uploaded safety equipment and facility images</CardDescription>
                  </div>
                  <Button size="sm">
                    <Upload className="mr-2 h-4 w-4" />
                    Upload New
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {mockSafetyImages.map((image) => (
                    <div key={image.id} className="border rounded-lg p-3 space-y-3">
                      <img
                        src={image.url || "/placeholder.svg"}
                        alt="Safety equipment"
                        className="w-full h-32 object-cover rounded"
                      />
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="outline">AI Score: {image.score}%</Badge>
                          <span className="text-xs text-muted-foreground">{image.uploadedAt}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{image.analysis}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contact" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>Primary contacts for emergency coordination</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Primary Contact</h4>
                    <div className="space-y-2">
                      <p className="text-sm">Dr. Rajesh Kumar</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="h-4 w-4" />
                        +91 98765 43210
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Mail className="h-4 w-4" />
                        admin@mti.edu.in
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Emergency Coordinator</h4>
                    <div className="space-y-2">
                      <p className="text-sm">Prof. Sunita Sharma</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="h-4 w-4" />
                        +91 98765 43211
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Mail className="h-4 w-4" />
                        emergency@mti.edu.in
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
