"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { useGlobalState } from "@/hooks/use-global-state"
import { Navbar } from "@/components/layout/navbar"
import { DashboardStats } from "@/components/student/dashboard-stats"
import { QuizCard } from "@/components/student/quiz-card"
import { Leaderboard } from "@/components/student/leaderboard"
import { UpcomingDrills } from "@/components/student/upcoming-drills"
import { RecentActivity } from "@/components/student/recent-activity"
import { EmergencyAssistant } from "@/components/student/emergency-assistant"
import { DisasterPuzzles } from "@/components/student/disaster-puzzles"
import { FloatingChatbot } from "@/components/ai/floating-chatbot"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { BookOpen, Bell, Target, Clock, Star, Trophy } from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { getAvatarUrl, getInitials } from "@/lib/avatar-utils"

// Mock data for demo
const mockStats = {
  totalQuizzes: 12,
  completedQuizzes: 8,
  totalPoints: 850,
  currentStreak: 5,
  badges: ["Fire Safety Expert", "Earthquake Prepared", "First Responder"],
  nextDrill: "Fire Drill - Tomorrow 2:00 PM",
}

const mockQuizzes = [
  {
    id: "1",
    title: "Fire Safety Basics",
    description: "Learn essential fire safety protocols and evacuation procedures",
    category: "Fire Safety",
    difficulty: "easy" as const,
    duration: 15,
    questions: 10,
    completed: true,
    score: 85,
    participants: 234,
  },
  {
    id: "2",
    title: "Earthquake Response",
    description: "Understanding earthquake safety measures and response techniques",
    category: "Earthquake",
    difficulty: "medium" as const,
    duration: 20,
    questions: 15,
    completed: false,
    participants: 189,
  },
  {
    id: "3",
    title: "Flood Preparedness",
    description: "Comprehensive guide to flood safety and emergency planning",
    category: "Flood Safety",
    difficulty: "hard" as const,
    duration: 25,
    questions: 20,
    completed: false,
    participants: 156,
  },
]

const mockLeaderboard = [
  { id: "1", name: "Rahul Sharma", points: 850, rank: 1, badges: 3 },
  { id: "2", name: "Priya Singh", points: 820, rank: 2, badges: 4 },
  { id: "3", name: "Amit Kumar", points: 780, rank: 3, badges: 2 },
  { id: "4", name: "Sneha Patel", points: 750, rank: 4, badges: 3 },
  { id: "5", name: "Vikram Joshi", points: 720, rank: 5, badges: 2 },
]

const mockDrills = [
  {
    id: "1",
    title: "Monthly Fire Drill",
    type: "fire" as const,
    date: "Dec 15, 2024",
    time: "2:00 PM",
    location: "Main Building",
    participants: 450,
    status: "upcoming" as const,
    isVirtual: false,
    targetInstitutes: ["inst-1"],
  },
  {
    id: "2",
    title: "Earthquake Simulation",
    type: "earthquake" as const,
    date: "Dec 20, 2024",
    time: "10:30 AM",
    location: "Virtual Platform",
    participants: 320,
    status: "upcoming" as const,
    isVirtual: true,
    targetInstitutes: ["inst-1"],
  },
]

const mockActivities = [
  {
    id: "1",
    type: "quiz_completed" as const,
    title: "Fire Safety Quiz Completed",
    description: "Scored 85% on Fire Safety Basics quiz",
    timestamp: "2024-12-10T14:30:00Z",
    points: 25,
  },
  {
    id: "2",
    type: "badge_earned" as const,
    title: "Badge Earned",
    description: "Earned 'Fire Safety Expert' badge",
    timestamp: "2024-12-10T14:35:00Z",
    badge: "Fire Safety Expert",
  },
  {
    id: "3",
    type: "streak_milestone" as const,
    title: "5-Day Streak!",
    description: "Maintained learning streak for 5 consecutive days",
    timestamp: "2024-12-09T09:00:00Z",
    points: 10,
  },
]



export default function StudentDashboard() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const { alerts, drills, markAlertAsRead } = useGlobalState()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
      return
    }

    if (user?.role !== "student") {
      router.push("/")
      return
    }

    setIsLoading(false)
  }, [isAuthenticated, user, router])

  const handleStartQuiz = (quizId: string) => {
    router.push(`/quiz/${quizId}`)
  }

  const handleJoinDrill = (drillId: string) => {
    router.push(`/drill/${drillId}`)
  }

  const handleStartPuzzle = (puzzleId: string) => {
    router.push(`/puzzle/${puzzleId}`)
  }

  const handleEmergencyCall = () => {
    toast({
      title: "Emergency Services Contacted",
      description: "Emergency services have been notified. Help is on the way.",
      variant: "destructive",
    })
  }

  const studentDrills = drills.filter((drill) => {
    return drill.status === "upcoming" && drill.targetInstitutes.includes(user?.institutionId || "inst-1")
  })

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Welcome Section with User Profile */}
        <div className="bg-gradient-to-r from-primary/10 to-blue-500/10 rounded-lg p-6 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex-shrink-0">
              <Avatar className="h-16 w-16 border-2 border-primary">
                <AvatarImage 
                  src={user?.avatar || getAvatarUrl(user || { name: 'User' }, 64)} 
                  alt={user?.name || "User"}
                  className="object-cover"
                  onError={(e) => {
                    // Fallback to generated avatar on error
                    const target = e.target as HTMLImageElement
                    target.src = getAvatarUrl({ name: user?.name || 'User' }, 64)
                  }}
                />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-lg font-semibold">
                  {getInitials(user?.name || 'User')}
                </AvatarFallback>
              </Avatar>
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-balance flex items-center gap-2">
                Welcome back, {user?.name || "Student"}! 👋
              </h1>
              <p className="text-muted-foreground text-pretty flex items-center gap-2 mt-1">
                {user?.institutionName && (
                  <>
                    <span className="text-sm">{user.institutionName}</span>
                    {user?.email && (
                      <>
                        <span className="text-xs">•</span>
                        <span className="text-sm">{user.email}</span>
                      </>
                    )}
                  </>
                )}
                {!user?.institutionName && user?.email && (
                  <span className="text-sm">{user.email}</span>
                )}
              </p>
              <p className="text-muted-foreground text-pretty mt-2">
                Continue your disaster preparedness journey and stay safe.
              </p>
            </div>
          </div>
        </div>



        {/* Dashboard Stats */}
        <DashboardStats stats={mockStats} />

        {/* Tabbed Interface */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="learning">Learning</TabsTrigger>
            <TabsTrigger value="rewards">Rewards</TabsTrigger>
            <TabsTrigger value="puzzles">Puzzles</TabsTrigger>
            <TabsTrigger value="emergency">Emergency</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Main Content Grid */}
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Left Column - Quizzes and Activities */}
              <div className="lg:col-span-2 space-y-6">
                {/* Available Quizzes */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-semibold flex items-center gap-2">
                      <BookOpen className="h-6 w-6 text-primary" />
                      Available Quizzes
                    </h2>
                    <Button variant="outline" size="sm">
                      View All
                    </Button>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    {mockQuizzes.map((quiz) => (
                      <QuizCard key={quiz.id} quiz={quiz} onStartQuiz={handleStartQuiz} />
                    ))}
                  </div>
                </div>

                {/* Upcoming Drills */}
                <UpcomingDrills drills={studentDrills} onJoinDrill={handleJoinDrill} />
              </div>

              {/* Right Column - Leaderboard and Activity */}
              <div className="space-y-6">
                <Leaderboard entries={mockLeaderboard} currentUserId="1" />
                <RecentActivity activities={mockActivities} />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="learning" className="space-y-6">
            <div className="text-center space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => router.push('/learning')}>
                  <CardContent className="p-6 text-center">
                    <BookOpen className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Learning Modules</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Interactive videos, 3D simulations, and gamified learning experiences
                    </p>
                    <Button className="w-full">
                      Start Learning
                    </Button>
                  </CardContent>
                </Card>
                
                <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => router.push('/learning/game/evacuation-quiz-3d')}>
                  <CardContent className="p-6 text-center">
                    <Target className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">3D Quiz Challenge</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Navigate 3D emergency scenarios and make critical decisions
                    </p>
                    <Button variant="outline" className="w-full">
                      Play 3D Quiz
                    </Button>
                  </CardContent>
                </Card>
                
                <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => router.push('/learning/video/fire-basics')}>
                  <CardContent className="p-6 text-center">
                    <Bell className="h-12 w-12 text-red-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Video Lessons</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Watch expert-guided video lessons with interactive features
                    </p>
                    <Button variant="outline" className="w-full">
                      Watch Videos
                    </Button>
                  </CardContent>
                </Card>
              </div>
              
              <div className="mt-8">
                <h3 className="text-xl font-semibold mb-4">Featured Learning Path</h3>
                <Card className="p-6 bg-gradient-to-r from-primary/10 to-blue-500/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-semibold mb-2">🔥 Fire Safety Mastery</h4>
                      <p className="text-muted-foreground mb-4">
                        Complete path: Basic concepts → Video lessons → 3D simulation → Assessment
                      </p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          90 minutes
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="h-4 w-4" />
                          500 points
                        </span>
                        <span className="flex items-center gap-1">
                          <Trophy className="h-4 w-4" />
                          3 badges
                        </span>
                      </div>
                    </div>
                    <Button onClick={() => router.push('/learning')}>
                      Start Path
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="rewards" className="space-y-6">
            <div className="text-center space-y-4">
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Trophy className="h-6 w-6 text-yellow-500" />
                      Your Achievements
                    </CardTitle>
                    <CardDescription>
                      Track your learning progress and earned rewards
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-primary">2,450</div>
                        <p className="text-xs text-muted-foreground">Total Points</p>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-yellow-500">7</div>
                        <p className="text-xs text-muted-foreground">Badges</p>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-blue-500">12</div>
                        <p className="text-xs text-muted-foreground">Level</p>
                      </div>
                    </div>
                    <Button onClick={() => router.push('/rewards')} className="w-full">
                      View All Rewards
                    </Button>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Star className="h-6 w-6 text-purple-500" />
                      Recent Badges
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-2 bg-muted rounded-lg">
                        <div className="text-2xl">🔥</div>
                        <div>
                          <p className="font-medium text-sm">Fire Safety Expert</p>
                          <p className="text-xs text-muted-foreground">Completed all fire modules</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2 bg-muted rounded-lg">
                        <div className="text-2xl">⚡</div>
                        <div>
                          <p className="font-medium text-sm">Streak Master</p>
                          <p className="text-xs text-muted-foreground">7-day learning streak</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2 bg-muted rounded-lg">
                        <div className="text-2xl">🎯</div>
                        <div>
                          <p className="font-medium text-sm">Quiz Champion</p>
                          <p className="text-xs text-muted-foreground">Perfect 3D quiz score</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="puzzles" className="space-y-6">
            <DisasterPuzzles onStartPuzzle={handleStartPuzzle} />
          </TabsContent>

          <TabsContent value="emergency" className="space-y-6">
            <EmergencyAssistant onEmergencyCall={handleEmergencyCall} />
          </TabsContent>


        </Tabs>
      </main>

      {/* Floating AI Chatbot */}
      <FloatingChatbot />
    </div>
  )
}
