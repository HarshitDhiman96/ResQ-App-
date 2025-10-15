"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { Navbar } from "@/components/layout/navbar"
import { InstitutionOverview } from "@/components/admin/institution-overview"
import { DrillManagement } from "@/components/admin/drill-management"
import { StudentList } from "@/components/admin/student-list"
import { SafetyAssessment } from "@/components/admin/safety-assessment"
import { StudentProgressChart } from "@/components/admin/student-progress-chart"
import { EnhancedImageAnalyzer } from "@/components/admin/enhanced-image-analyzer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Shield, 
  Users, 
  BookOpen, 
  BarChart3, 
  AlertTriangle, 
  Camera,
  TrendingUp,
  Clock,
  CheckCircle
} from "lucide-react"
import { getAvatarUrl, getInitials } from "@/lib/avatar-utils"

// Mock data for admin dashboard
const mockInstitutionStats = {
  totalStudents: 1248,
  activeStudents: 892,
  completedQuizzes: 150,
  totalQuizzes: 20,
  upcomingDrills: 6,
  preparednessScore: 85.2,
  safetyRating: "A" as const,
  lastDrillDate: "2024-12-05"
}

const mockProgressData = [
  { category: "Fire Safety", completed: 850, total: 1248, percentage: 68 },
  { category: "Earthquake", completed: 720, total: 1248, percentage: 58 },
  { category: "Flood", completed: 680, total: 1248, percentage: 54 },
  { category: "Medical", completed: 890, total: 1248, percentage: 71 },
  { category: "Evacuation", completed: 920, total: 1248, percentage: 74 }
]

const mockSafetyAssessments = [
  {
    id: "1",
    category: "Fire Safety",
    item: "Fire Extinguishers",
    status: "good" as const,
    lastChecked: "2024-12-10",
    nextCheck: "2025-01-10",
    score: 85
  },
  {
    id: "2",
    category: "Emergency Exits",
    item: "Exit Signs",
    status: "warning" as const,
    lastChecked: "2024-12-08",
    nextCheck: "2024-12-15",
    score: 70
  }
]

const mockStudents = [
  {
    id: "1",
    name: "Rahul Sharma",
    email: "rahul.sharma@example.com",
    class: "Computer Science - 3rd Year",
    course: "Computer Science",
    year: "3rd Year",
    joinDate: "2024-09-01",
    quizzesCompleted: 12,
    totalQuizzes: 20,
    drillsAttended: 8,
    averageScore: 88,
    points: 850,
    lastActive: "2024-12-10",
    status: "active" as const
  },
  {
    id: "2", 
    name: "Priya Singh",
    email: "priya.singh@example.com",
    class: "Mechanical Engineering - 2nd Year",
    course: "Mechanical Engineering",
    year: "2nd Year",
    joinDate: "2024-09-01",
    quizzesCompleted: 10,
    totalQuizzes: 20,
    drillsAttended: 6,
    averageScore: 92,
    points: 920,
    lastActive: "2024-12-09",
    status: "active" as const
  },
  {
    id: "3",
    name: "Amit Kumar", 
    email: "amit.kumar@example.com",
    class: "Civil Engineering - 4th Year",
    course: "Civil Engineering",
    year: "4th Year",
    joinDate: "2024-09-01",
    quizzesCompleted: 15,
    totalQuizzes: 20,
    drillsAttended: 10,
    averageScore: 85,
    points: 780,
    lastActive: "2024-12-08",
    status: "inactive" as const
  }
]

const mockDrills = [
  {
    id: "1",
    title: "Monthly Fire Drill",
    description: "Comprehensive fire evacuation drill for all students and staff",
    type: "fire" as const,
    date: "Dec 15, 2024",
    time: "2:00 PM",
    location: "Main Building",
    participants: 450,
    status: "scheduled" as const,
    isVirtual: false,
  },
  {
    id: "2",
    title: "Earthquake Simulation",
    description: "Virtual earthquake response training with 3D simulation",
    type: "earthquake" as const,
    date: "Dec 20, 2024", 
    time: "10:30 AM",
    location: "Virtual Platform",
    participants: 320,
    status: "scheduled" as const,
    isVirtual: true,
  }
]

export default function AdminDashboard() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
      return
    }

    if (user?.role !== "admin") {
      router.push("/")
      return
    }

    setIsLoading(false)
  }, [isAuthenticated, user, router])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg p-6 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex-shrink-0">
              <Avatar className="h-16 w-16 border-2 border-primary">
                <AvatarImage 
                  src={user?.avatar || getAvatarUrl(user || { name: 'Admin' }, 64)} 
                  alt={user?.name || "Admin"}
                  className="object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = getAvatarUrl({ name: user?.name || 'Admin' }, 64)
                  }}
                />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-lg font-semibold">
                  {getInitials(user?.name || 'Admin')}
                </AvatarFallback>
              </Avatar>
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-balance flex items-center gap-2">
                <Shield className="h-8 w-8 text-blue-500" />
                Admin Dashboard
              </h1>
              <p className="text-muted-foreground text-pretty mt-1">
                Welcome back, {user?.name || "Administrator"}! Manage your institution's disaster preparedness.
              </p>
              {user?.institutionName && (
                <p className="text-sm text-muted-foreground mt-2">
                  {user.institutionName}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockInstitutionStats.totalStudents}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-500">+{mockInstitutionStats.activeStudents}</span> active
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed Drills</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-yellow-500">{mockInstitutionStats.upcomingDrills}</span> upcoming
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Score</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockInstitutionStats.preparednessScore}%</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-500">+2.5%</span> from last month
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Safety Rating</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockInstitutionStats.safetyRating}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-500">Excellent</span> rating
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="drills">Drills</TabsTrigger>
            <TabsTrigger value="safety">Safety</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="scanner">Scanner</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <InstitutionOverview stats={mockInstitutionStats} />
              <StudentProgressChart data={mockProgressData} />
            </div>
          </TabsContent>

          <TabsContent value="students" className="space-y-6">
            <StudentList 
              students={mockStudents} 
              onContactStudent={(id) => console.log('Contact student:', id)}
              onExportData={() => console.log('Export data')}
            />
          </TabsContent>

          <TabsContent value="drills" className="space-y-6">
            <DrillManagement 
              drills={mockDrills}
              onCreateDrill={(drill) => console.log('Create drill:', drill)}
              onEditDrill={(id, drill) => console.log('Edit drill:', id, drill)}
              onDeleteDrill={(id) => console.log('Delete drill:', id)}
            />
          </TabsContent>

          <TabsContent value="safety" className="space-y-6">
            <SafetyAssessment 
              assessments={mockSafetyAssessments}
              overallScore={85}
              onUploadImage={() => console.log('Upload image')}
              onScheduleAssessment={() => console.log('Schedule assessment')}
            />
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Institution Analytics
                  </CardTitle>
                  <CardDescription>
                    Detailed analytics and performance metrics
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Advanced analytics features coming soon
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="scanner" className="space-y-6">
            <EnhancedImageAnalyzer />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
