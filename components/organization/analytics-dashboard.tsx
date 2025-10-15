"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Award, 
  Target, 
  BookOpen,
  Clock,
  CheckCircle,
  AlertTriangle,
  Download
} from "lucide-react"

interface StudentPerformanceData {
  id: string
  name: string
  class: string
  totalQuizzes: number
  completedQuizzes: number
  averageScore: number
  points: number
  lastActive: string
  strengths: string[]
  weaknesses: string[]
  status: "excellent" | "good" | "needs_improvement" | "inactive"
}

interface PerformanceCategory {
  category: string
  studentsCompleted: number
  totalStudents: number
  averageScore: number
  trend: "up" | "down" | "stable"
}

interface OrganizationAnalyticsProps {
  students: StudentPerformanceData[]
  categories: PerformanceCategory[]
  organizationStats: {
    totalStudents: number
    activeStudents: number
    averageCompletionRate: number
    overallScore: number
    topPerformers: number
    needsAttention: number
  }
}

const mockData: OrganizationAnalyticsProps = {
  students: [
    {
      id: "1",
      name: "Rahul Sharma",
      class: "Class 10-A",
      totalQuizzes: 12,
      completedQuizzes: 10,
      averageScore: 88,
      points: 920,
      lastActive: "2 hours ago",
      strengths: ["Fire Safety", "First Aid"],
      weaknesses: ["Earthquake Response"],
      status: "excellent"
    },
    {
      id: "2", 
      name: "Priya Singh",
      class: "Class 10-B",
      totalQuizzes: 12,
      completedQuizzes: 9,
      averageScore: 82,
      points: 850,
      lastActive: "1 day ago",
      strengths: ["Flood Safety", "General Preparedness"],
      weaknesses: ["Fire Safety"],
      status: "good"
    },
    {
      id: "3",
      name: "Amit Kumar", 
      class: "Class 9-A",
      totalQuizzes: 12,
      completedQuizzes: 5,
      averageScore: 65,
      points: 420,
      lastActive: "1 week ago",
      strengths: ["First Aid"],
      weaknesses: ["Fire Safety", "Earthquake Response"],
      status: "needs_improvement"
    }
  ],
  categories: [
    {
      category: "Fire Safety",
      studentsCompleted: 320,
      totalStudents: 450,
      averageScore: 78,
      trend: "up"
    },
    {
      category: "Earthquake Response",
      studentsCompleted: 280,
      totalStudents: 450,
      averageScore: 72,
      trend: "stable"
    },
    {
      category: "Flood Safety",
      studentsCompleted: 250,
      totalStudents: 450,
      averageScore: 85,
      trend: "up"
    },
    {
      category: "First Aid",
      studentsCompleted: 390,
      totalStudents: 450,
      averageScore: 81,
      trend: "down"
    }
  ],
  organizationStats: {
    totalStudents: 450,
    activeStudents: 380,
    averageCompletionRate: 73,
    overallScore: 79,
    topPerformers: 85,
    needsAttention: 45
  }
}

export function OrganizationAnalytics({ 
  students = mockData.students, 
  categories = mockData.categories,
  organizationStats = mockData.organizationStats 
}: Partial<OrganizationAnalyticsProps> = {}) {

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "good":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      case "needs_improvement":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "inactive":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-3 w-3 text-green-500" />
      case "down":
        return <TrendingUp className="h-3 w-3 text-red-500 rotate-180" />
      default:
        return <div className="h-3 w-3 rounded-full bg-gray-400" />
    }
  }

  const handleExportData = () => {
    console.log("Exporting performance data...")
  }

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Students</p>
                <p className="text-2xl font-bold">{organizationStats.totalStudents}</p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Students</p>
                <p className="text-2xl font-bold text-green-600">{organizationStats.activeStudents}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Completion Rate</p>
                <p className="text-2xl font-bold">{organizationStats.averageCompletionRate}%</p>
              </div>
              <Target className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Overall Score</p>
                <p className="text-2xl font-bold text-primary">{organizationStats.overallScore}/100</p>
              </div>
              <Award className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Analytics */}
      <Tabs defaultValue="overview" className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="performance">Student Performance</TabsTrigger>
            <TabsTrigger value="categories">Category Analysis</TabsTrigger>
          </TabsList>
          <Button variant="outline" onClick={handleExportData}>
            <Download className="mr-2 h-4 w-4" />
            Export Data
          </Button>
        </div>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Performance Distribution</CardTitle>
                <CardDescription>Students by performance level</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Top Performers</span>
                    <span className="text-sm font-medium">{organizationStats.topPerformers} students</span>
                  </div>
                  <Progress value={(organizationStats.topPerformers / organizationStats.totalStudents) * 100} className="h-2" />
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Needs Attention</span>
                    <span className="text-sm font-medium">{organizationStats.needsAttention} students</span>
                  </div>
                  <Progress value={(organizationStats.needsAttention / organizationStats.totalStudents) * 100} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
                <CardDescription>Student engagement trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-2 border rounded">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">Quiz Completions Today</span>
                    </div>
                    <Badge variant="secondary">+24</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-2 border rounded">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-blue-500" />
                      <span className="text-sm">Average Study Time</span>
                    </div>
                    <Badge variant="secondary">45min</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-2 border rounded">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-yellow-500" />
                      <span className="text-sm">Students Inactive (7d+)</span>
                    </div>
                    <Badge variant="destructive">12</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Individual Student Performance</CardTitle>
              <CardDescription>Detailed view of each student&apos;s progress</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {students.map((student) => (
                  <div key={student.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium">{student.name}</h4>
                        <p className="text-sm text-muted-foreground">{student.class}</p>
                      </div>
                      <Badge className={getStatusColor(student.status)}>
                        {student.status.replace('_', ' ')}
                      </Badge>
                    </div>

                    <div className="grid md:grid-cols-4 gap-4 mb-3">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-primary">{student.averageScore}%</p>
                        <p className="text-xs text-muted-foreground">Average Score</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold">{student.completedQuizzes}/{student.totalQuizzes}</p>
                        <p className="text-xs text-muted-foreground">Quizzes Done</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-yellow-600">{student.points}</p>
                        <p className="text-xs text-muted-foreground">Total Points</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium">{student.lastActive}</p>
                        <p className="text-xs text-muted-foreground">Last Active</p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-green-600 mb-1">Strengths:</p>
                        <div className="flex flex-wrap gap-1">
                          {student.strengths.map((strength, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {strength}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-red-600 mb-1">Needs Work:</p>
                        <div className="flex flex-wrap gap-1">
                          {student.weaknesses.map((weakness, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {weakness}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Category-wise Performance</CardTitle>
              <CardDescription>Performance analysis by disaster preparedness categories</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {categories.map((category, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-5 w-5 text-primary" />
                        <h4 className="font-medium">{category.category}</h4>
                        {getTrendIcon(category.trend)}
                      </div>
                      <Badge variant="secondary">
                        {Math.round((category.studentsCompleted / category.totalStudents) * 100)}% Complete
                      </Badge>
                    </div>

                    <div className="space-y-2 mb-3">
                      <div className="flex justify-between text-sm">
                        <span>Completion Progress</span>
                        <span>{category.studentsCompleted}/{category.totalStudents} students</span>
                      </div>
                      <Progress value={(category.studentsCompleted / category.totalStudents) * 100} className="h-2" />
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-xl font-bold text-primary">{category.averageScore}%</p>
                        <p className="text-xs text-muted-foreground">Average Score</p>
                      </div>
                      <div>
                        <p className="text-xl font-bold">{category.studentsCompleted}</p>
                        <p className="text-xs text-muted-foreground">Completed</p>
                      </div>
                      <div>
                        <p className="text-xl font-bold text-muted-foreground">
                          {category.totalStudents - category.studentsCompleted}
                        </p>
                        <p className="text-xs text-muted-foreground">Remaining</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}