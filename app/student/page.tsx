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
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Bell, Target, Clock, Star, Trophy, Brain, Shield, AlertTriangle, TrendingUp, Award, Zap, Heart, Users, Play, CheckCircle } from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { getAvatarUrl, getInitials } from "@/lib/avatar-utils"

// Mock data for demo
const mockStats = {
  totalQuizzes: 12,
  completedQuizzes: 8,
  totalPoints: 2450,
  currentStreak: 7,
  level: 12,
  badges: 7,
  completedModules: 15,
  totalModules: 20,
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
    score: 95,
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
    completed: true,
    score: 87,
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
  {
    id: "4",
    title: "Cyclone Safety",
    description: "Advanced cyclone preparation and survival strategies",
    category: "Natural Disasters",
    difficulty: "hard" as const,
    duration: 30,
    questions: 18,
    completed: false,
    participants: 143,
  },
]

const mockLeaderboard = [
  { id: "1", name: "Alex Johnson", points: 2450, rank: 1, badges: 7, avatar: "/student-avatar.png" },
  { id: "2", name: "Priya Singh", points: 2320, rank: 2, badges: 6, avatar: "/placeholder-user.jpg" },
  { id: "3", name: "Amit Kumar", points: 2180, rank: 3, badges: 5, avatar: "/placeholder-user.jpg" },
  { id: "4", name: "Sneha Patel", points: 2050, rank: 4, badges: 6, avatar: "/placeholder-user.jpg" },
  { id: "5", name: "Vikram Joshi", points: 1920, rank: 5, badges: 4, avatar: "/placeholder-user.jpg" },
]

const mockDrills = [
  {
    id: "1",
    title: "Fire Evacuation Drill",
    description: "Practice safe evacuation procedures during fire emergencies",
    type: "fire" as const,
    date: "2024-01-15",
    time: "14:00",
    location: "Main Building - All Floors",
    participants: 150,
    status: "upcoming" as const,
    isVirtual: false,
  },
  {
    id: "2",
    title: "Earthquake Safety Drill",
    description: "Drop, cover, and hold on techniques during seismic events",
    type: "earthquake" as const,
    date: "2024-01-18",
    time: "10:30",
    location: "Campus Wide",
    participants: 200,
    status: "upcoming" as const,
    isVirtual: false,
  },
  {
    id: "3",
    title: "Flood Response Simulation",
    description: "Emergency response protocols for flood scenarios",
    type: "flood" as const,
    date: "2024-01-22",
    time: "15:00",
    location: "Safety Training Center",
    participants: 180,
    status: "upcoming" as const,
    isVirtual: true,
  },
]

const mockLearningPaths = [
  {
    id: "1",
    title: "Disaster Preparedness Foundation",
    description: "Essential knowledge for disaster readiness",
    modules: 8,
    completedModules: 6,
    estimatedTime: "4 hours",
    difficulty: "beginner",
    category: "Foundation",
    points: 400,
    badges: 2,
  },
  {
    id: "2",
    title: "Advanced Emergency Response",
    description: "Professional-level emergency management techniques",
    modules: 12,
    completedModules: 3,
    estimatedTime: "8 hours",
    difficulty: "advanced",
    category: "Professional",
    points: 800,
    badges: 4,
  },
  {
    id: "3",
    title: "Community Safety Leadership",
    description: "Lead your community in disaster preparedness",
    modules: 10,
    completedModules: 0,
    estimatedTime: "6 hours",
    difficulty: "intermediate",
    category: "Leadership",
    points: 600,
    badges: 3,
  },
]

const mockActivities = [
  {
    id: "1",
    type: "quiz_completed" as const,
    title: "Fire Safety Quiz Completed",
    description: "Scored 95% on Fire Safety Basics quiz",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    points: 150,
  },
  {
    id: "2",
    type: "badge_earned" as const,
    title: "New Badge Earned",
    description: "Fire Safety Expert badge unlocked",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
    badge: "Fire Safety Expert",
  },
  {
    id: "3",
    type: "streak_milestone" as const,
    title: "7-Day Streak Milestone",
    description: "Congratulations on maintaining your learning streak!",
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    points: 100,
  },
  {
    id: "4",
    type: "drill_participated" as const,
    title: "Earthquake Drill Participation",
    description: "Successfully completed earthquake response drill",
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
    points: 200,
    badge: "Drill Participant",
  },
  {
    id: "5",
    type: "quiz_completed" as const,
    title: "Earthquake Response Quiz",
    description: "Scored 87% on Earthquake Response techniques",
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    points: 130,
  },
]

export default function StudentDashboard() {
  const router = useRouter()
  
  // Safely handle auth hook
  let user = null
  try {
    const authResult = useAuth()
    user = authResult?.user || null
  } catch (error) {
    console.log("Auth hook error:", error)
  }
  
  // Safely handle global state hook
  try {
    useGlobalState()
  } catch (error) {
    console.log("Global state hook error:", error)
  }
  
  const [currentUser] = useState({
    name: (user as any)?.displayName || "Alex Johnson",
    email: (user as any)?.email || "alex@example.com",
    level: mockStats.level,
    points: mockStats.totalPoints,
    badges: mockStats.badges,
    streak: mockStats.currentStreak,
    completedModules: mockStats.completedModules,
    totalModules: mockStats.totalModules,
    avatar: (user as any)?.photoURL || "/student-avatar.png"
  })

  const handleQuizStart = (quizId: string) => {
    router.push(`/quiz/${quizId}`)
  }

  const handleDrillJoin = (drillId: string) => {
    router.push(`/drill/${drillId}`)
  }

  const handleStartPuzzle = (puzzleId: string) => {
    router.push(`/puzzle/${puzzleId}`)
  }

  const handleEmergencyCall = () => {
    toast({
      title: "Emergency Services Contacted",
      description: "Help is on the way. Stay calm and follow safety protocols.",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-red-50 font-['Inter',sans-serif]">
      <Navbar />
      
      {/* Hero Header with Gradient */}
      <div className="bg-gradient-to-r from-[#FF6600] to-[#FF3D3D] shadow-xl">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-center justify-between text-white">
            <div className="flex items-center space-x-6">
              <Avatar className="h-20 w-20 ring-4 ring-white/30">
                <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                <AvatarFallback className="bg-white text-orange-600 text-xl font-bold">
                  {getInitials(currentUser.name)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-4xl font-bold mb-2">Welcome back, {currentUser.name}!</h1>
                <p className="text-orange-100 text-lg">Ready to continue your safety journey?</p>
                <div className="flex items-center gap-4 mt-3">
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    Level {currentUser.level}
                  </Badge>
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    🔥 {currentUser.streak} day streak
                  </Badge>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold mb-1">{currentUser.points.toLocaleString()}</div>
                  <div className="text-orange-100">Points</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-1">{currentUser.badges}</div>
                  <div className="text-orange-100">Badges</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-1">{Math.round((currentUser.completedModules / currentUser.totalModules) * 100)}%</div>
                  <div className="text-orange-100">Complete</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="grid w-full grid-cols-6 bg-white/80 backdrop-blur-md border border-orange-200 rounded-2xl p-2 shadow-xl">
            <TabsTrigger 
              value="overview" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#FF6600] data-[state=active]:to-[#FF3D3D] data-[state=active]:text-white rounded-xl font-semibold transition-all duration-300 hover:bg-orange-100"
            >
              <Target className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger 
              value="learning"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#FF6600] data-[state=active]:to-[#FF3D3D] data-[state=active]:text-white rounded-xl font-semibold transition-all duration-300 hover:bg-orange-100"
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Learning
            </TabsTrigger>
            <TabsTrigger 
              value="quizzes"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#FF6600] data-[state=active]:to-[#FF3D3D] data-[state=active]:text-white rounded-xl font-semibold transition-all duration-300 hover:bg-orange-100"
            >
              <Brain className="h-4 w-4 mr-2" />
              Quizzes
            </TabsTrigger>
            <TabsTrigger 
              value="rewards"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#FF6600] data-[state=active]:to-[#FF3D3D] data-[state=active]:text-white rounded-xl font-semibold transition-all duration-300 hover:bg-orange-100"
            >
              <Trophy className="h-4 w-4 mr-2" />
              Rewards
            </TabsTrigger>
            <TabsTrigger 
              value="puzzles"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#FF6600] data-[state=active]:to-[#FF3D3D] data-[state=active]:text-white rounded-xl font-semibold transition-all duration-300 hover:bg-orange-100"
            >
              <Shield className="h-4 w-4 mr-2" />
              Puzzles
            </TabsTrigger>
            <TabsTrigger 
              value="emergency"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#FF6600] data-[state=active]:to-[#FF3D3D] data-[state=active]:text-white rounded-xl font-semibold transition-all duration-300 hover:bg-orange-100"
            >
              <AlertTriangle className="h-4 w-4 mr-2" />
              Emergency
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            {/* Quick Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-600 font-semibold text-sm">Completed Quizzes</p>
                      <p className="text-3xl font-bold text-blue-900">{mockStats.completedQuizzes}</p>
                      <p className="text-blue-500 text-xs">of {mockStats.totalQuizzes} total</p>
                    </div>
                    <CheckCircle className="h-12 w-12 text-blue-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-600 font-semibold text-sm">Current Streak</p>
                      <p className="text-3xl font-bold text-green-900">{mockStats.currentStreak}</p>
                      <p className="text-green-500 text-xs">days active</p>
                    </div>
                    <Zap className="h-12 w-12 text-green-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-600 font-semibold text-sm">Total Badges</p>
                      <p className="text-3xl font-bold text-purple-900">{mockStats.badges}</p>
                      <p className="text-purple-500 text-xs">achievements</p>
                    </div>
                    <Award className="h-12 w-12 text-purple-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-600 font-semibold text-sm">Progress</p>
                      <p className="text-3xl font-bold text-orange-900">{Math.round((mockStats.completedModules / mockStats.totalModules) * 100)}%</p>
                      <p className="text-orange-500 text-xs">{mockStats.completedModules} of {mockStats.totalModules} modules</p>
                    </div>
                    <TrendingUp className="h-12 w-12 text-orange-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Recent Activity & Upcoming Drills */}
              <div className="lg:col-span-2 space-y-8">
                <Card className="bg-white/80 backdrop-blur-sm border-orange-200 shadow-xl">
                  <CardHeader className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-t-lg">
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <Clock className="h-6 w-6" />
                      Upcoming Drills
                    </CardTitle>
                    <CardDescription className="text-orange-100">
                      Don't miss these important safety exercises
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <UpcomingDrills drills={mockDrills} onJoinDrill={handleDrillJoin} />
                  </CardContent>
                </Card>

                <Card className="bg-white/80 backdrop-blur-sm border-orange-200 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <Target className="h-6 w-6 text-orange-600" />
                      Recent Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <RecentActivity activities={mockActivities} />
                  </CardContent>
                </Card>
              </div>

              {/* Leaderboard */}
              <div className="space-y-8">
                <Card className="bg-white/80 backdrop-blur-sm border-orange-200 shadow-xl">
                  <CardHeader className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-t-lg">
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <Trophy className="h-6 w-6" />
                      Leaderboard
                    </CardTitle>
                    <CardDescription className="text-yellow-100">
                      See how you rank among peers
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <Leaderboard entries={mockLeaderboard} currentUserId="1" />
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Learning Tab */}
          <TabsContent value="learning" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockLearningPaths.map((path) => (
                <Card key={path.id} className="bg-white/80 backdrop-blur-sm border-orange-200 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="border-orange-300 text-orange-700">
                        {path.category}
                      </Badge>
                      <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                        {path.difficulty}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl">{path.title}</CardTitle>
                    <CardDescription className="text-gray-600">
                      {path.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>{path.modules} modules</span>
                      <span>{path.estimatedTime}</span>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{Math.round((path.completedModules / path.modules) * 100)}%</span>
                      </div>
                      <Progress 
                        value={(path.completedModules / path.modules) * 100} 
                        className="h-2"
                      />
                    </div>
                    
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500" />
                          {path.points} pts
                        </span>
                        <span className="flex items-center gap-1">
                          <Trophy className="h-4 w-4 text-purple-500" />
                          {path.badges} badges
                        </span>
                      </div>
                      <Button 
                        onClick={() => router.push('/learning')} 
                        className="bg-gradient-to-r from-[#FF6600] to-[#FF3D3D] hover:from-[#FF5500] hover:to-[#FF2D2D]"
                      >
                        {path.completedModules > 0 ? 'Continue' : 'Start'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Quizzes Tab */}
          <TabsContent value="quizzes" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockQuizzes.map((quiz) => (
                <Card key={quiz.id} className="bg-white/80 backdrop-blur-sm border-orange-200 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge 
                        variant={quiz.difficulty === 'easy' ? 'default' : quiz.difficulty === 'medium' ? 'secondary' : 'destructive'}
                        className={
                          quiz.difficulty === 'easy' 
                            ? 'bg-green-100 text-green-800 border-green-200' 
                            : quiz.difficulty === 'medium' 
                            ? 'bg-yellow-100 text-yellow-800 border-yellow-200' 
                            : 'bg-red-100 text-red-800 border-red-200'
                        }
                      >
                        {quiz.difficulty}
                      </Badge>
                      {quiz.completed && (
                        <Badge className="bg-green-100 text-green-800 border-green-200">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Completed
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-xl">{quiz.title}</CardTitle>
                    <CardDescription className="text-gray-600">
                      {quiz.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-3 gap-2 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {quiz.duration}m
                      </div>
                      <div className="flex items-center gap-1">
                        <Target className="h-4 w-4" />
                        {quiz.questions}Q
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {quiz.participants}
                      </div>
                    </div>
                    
                    {quiz.completed && quiz.score && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-green-800">Your Score</span>
                          <span className="text-lg font-bold text-green-600">{quiz.score}%</span>
                        </div>
                      </div>
                    )}
                    
                    <Button 
                      onClick={() => handleQuizStart(quiz.id)} 
                      className="w-full bg-gradient-to-r from-[#FF6600] to-[#FF3D3D] hover:from-[#FF5500] hover:to-[#FF2D2D]"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      {quiz.completed ? 'Retake Quiz' : 'Start Quiz'}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Rewards Tab */}
          <TabsContent value="rewards" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="bg-gradient-to-br from-yellow-50 to-orange-100 border-orange-200 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-t-lg">
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Trophy className="h-8 w-8" />
                    Your Achievements
                  </CardTitle>
                  <CardDescription className="text-yellow-100">
                    Track your learning progress and earned rewards
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-6 text-center">
                    <div className="space-y-2">
                      <div className="text-3xl font-bold bg-gradient-to-r from-[#FF6600] to-[#FF3D3D] bg-clip-text text-transparent">
                        {mockStats.totalPoints.toLocaleString()}
                      </div>
                      <p className="text-sm font-medium text-orange-700">Total Points</p>
                    </div>
                    <div className="space-y-2">
                      <div className="text-3xl font-bold text-yellow-600">{mockStats.badges}</div>
                      <p className="text-sm font-medium text-orange-700">Badges</p>
                    </div>
                    <div className="space-y-2">
                      <div className="text-3xl font-bold text-purple-600">{mockStats.level}</div>
                      <p className="text-sm font-medium text-orange-700">Level</p>
                    </div>
                  </div>
                  <Button 
                    onClick={() => router.push('/rewards')} 
                    className="w-full bg-gradient-to-r from-[#FF6600] to-[#FF3D3D] hover:from-[#FF5500] hover:to-[#FF2D2D] text-lg py-6"
                  >
                    <Trophy className="h-5 w-5 mr-2" />
                    View All Rewards
                  </Button>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-purple-50 to-pink-100 border-purple-200 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-t-lg">
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Star className="h-8 w-8" />
                    Recent Badges
                  </CardTitle>
                  <CardDescription className="text-purple-100">
                    Your latest achievements
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {[
                      { emoji: "🔥", title: "Fire Safety Expert", desc: "Completed all fire modules", color: "red" },
                      { emoji: "⚡", title: "Streak Master", desc: "7-day learning streak", color: "yellow" },
                      { emoji: "🎯", title: "Quiz Champion", desc: "Perfect quiz scores", color: "green" },
                      { emoji: "🛡️", title: "Safety Guardian", desc: "Emergency drill participation", color: "blue" },
                    ].map((badge, index) => (
                      <div key={index} className="flex items-center gap-4 p-3 bg-white/70 rounded-xl border border-purple-200 hover:shadow-md transition-all duration-300">
                        <div className="text-3xl">{badge.emoji}</div>
                        <div className="flex-1">
                          <p className="font-semibold text-purple-900">{badge.title}</p>
                          <p className="text-sm text-purple-600">{badge.desc}</p>
                        </div>
                        <Badge className="bg-purple-100 text-purple-800 border-purple-200">
                          New
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Puzzles Tab */}
          <TabsContent value="puzzles" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border-orange-200 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Shield className="h-8 w-8" />
                  Interactive Safety Puzzles
                </CardTitle>
                <CardDescription className="text-green-100">
                  Learn through engaging puzzle challenges
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <DisasterPuzzles onStartPuzzle={handleStartPuzzle} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Emergency Tab */}
          <TabsContent value="emergency" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border-red-200 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-red-500 to-red-600 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <AlertTriangle className="h-8 w-8" />
                  Emergency Assistant
                </CardTitle>
                <CardDescription className="text-red-100">
                  Get immediate help during emergency situations
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <EmergencyAssistant onEmergencyCall={handleEmergencyCall} />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Floating AI Chatbot */}
      <FloatingChatbot />
    </div>
  )
}