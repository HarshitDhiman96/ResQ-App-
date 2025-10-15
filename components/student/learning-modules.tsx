"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { 
  BookOpen, 
  Play, 
  Trophy, 
  Star, 
  Clock, 
  Target, 
  Flame, 
  Zap, 
  Waves, 
  Heart,
  ArrowRight,
  Lock,
  CheckCircle,
  PlayCircle,
  Gamepad2,
  Award,
  TrendingUp
} from "lucide-react"
import type { LearningModule, LearningProgress, Badge as BadgeType } from "@/types/learning"

// Mock data for learning modules
const mockModules: LearningModule[] = [
  {
    id: "fire-basics",
    title: "Fire Safety Fundamentals",
    description: "Learn essential fire safety protocols, prevention techniques, and emergency response procedures.",
    category: "fire",
    type: "mixed",
    difficulty: "beginner",
    estimatedTime: 25,
    points: 100,
    status: "available",
    progress: 0,
    videoUrl: "https://example.com/fire-safety.mp4",
    thumbnailUrl: "/thumbnails/fire-safety.jpg",
    tags: ["fire", "prevention", "evacuation", "extinguisher"],
    createdAt: "2024-12-01",
    updatedAt: "2024-12-10"
  },
  {
    id: "earthquake-response",
    title: "Earthquake Emergency Response",
    description: "Master earthquake safety protocols including drop, cover, and hold techniques.",
    category: "earthquake",
    type: "video",
    difficulty: "intermediate",
    estimatedTime: 30,
    points: 150,
    status: "available",
    progress: 65,
    videoUrl: "https://example.com/earthquake.mp4",
    thumbnailUrl: "/thumbnails/earthquake.jpg",
    tags: ["earthquake", "safety", "response", "aftershocks"],
    createdAt: "2024-12-01",
    updatedAt: "2024-12-10"
  },
  {
    id: "flood-preparedness",
    title: "Flood Preparedness 3D Simulation",
    description: "Interactive 3D simulation of flood scenarios and evacuation procedures.",
    category: "flood",
    type: "game",
    difficulty: "advanced",
    estimatedTime: 45,
    points: 200,
    status: "locked",
    prerequisites: ["earthquake-response"],
    thumbnailUrl: "/thumbnails/flood-3d.jpg",
    tags: ["flood", "simulation", "3d", "evacuation"],
    createdAt: "2024-12-01",
    updatedAt: "2024-12-10"
  },
  {
    id: "first-aid-basics",
    title: "Basic First Aid Training",
    description: "Essential first aid techniques for emergency situations and injury assessment.",
    category: "medical",
    type: "mixed",
    difficulty: "beginner",
    estimatedTime: 40,
    points: 120,
    status: "available",
    progress: 0,
    videoUrl: "https://example.com/first-aid.mp4",
    thumbnailUrl: "/thumbnails/first-aid.jpg",
    tags: ["medical", "first-aid", "cpr", "bandaging"],
    createdAt: "2024-12-01",
    updatedAt: "2024-12-10"
  },
  {
    id: "evacuation-quiz-3d",
    title: "3D Evacuation Challenge",
    description: "Navigate through a 3D building and make correct evacuation decisions.",
    category: "evacuation",
    type: "game",
    difficulty: "intermediate",
    estimatedTime: 20,
    points: 180,
    status: "available",
    progress: 0,
    thumbnailUrl: "/thumbnails/evacuation-3d.jpg",
    tags: ["evacuation", "3d", "navigation", "decision-making"],
    createdAt: "2024-12-01",
    updatedAt: "2024-12-10"
  }
]

const categoryIcons = {
  fire: Flame,
  earthquake: Zap,
  flood: Waves,
  medical: Heart,
  evacuation: Target,
  general: BookOpen
}

const categoryColors = {
  fire: "text-red-500",
  earthquake: "text-yellow-500",
  flood: "text-blue-500",
  medical: "text-green-500",
  evacuation: "text-purple-500",
  general: "text-gray-500"
}

const difficultyColors = {
  beginner: "bg-green-100 text-green-800",
  intermediate: "bg-yellow-100 text-yellow-800",
  advanced: "bg-red-100 text-red-800"
}

interface LearningModulesProps {
  userProgress?: LearningProgress[]
  userBadges?: BadgeType[]
  onStartModule: (moduleId: string) => void
}

export function LearningModules({ 
  userProgress = [], 
  userBadges = [], 
  onStartModule 
}: LearningModulesProps) {
  const router = useRouter()
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("recommended")

  const categories = ["all", "fire", "earthquake", "flood", "medical", "evacuation", "general"]
  const difficulties = ["all", "beginner", "intermediate", "advanced"]

  const filteredModules = mockModules.filter(module => {
    const categoryMatch = selectedCategory === "all" || module.category === selectedCategory
    const difficultyMatch = selectedDifficulty === "all" || module.difficulty === selectedDifficulty
    return categoryMatch && difficultyMatch
  })

  const sortedModules = [...filteredModules].sort((a, b) => {
    switch (sortBy) {
      case "title":
        return a.title.localeCompare(b.title)
      case "difficulty":
        const difficultyOrder = { beginner: 1, intermediate: 2, advanced: 3 }
        return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]
      case "points":
        return b.points - a.points
      case "duration":
        return a.estimatedTime - b.estimatedTime
      default: // recommended
        return a.difficulty === "beginner" ? -1 : 1
    }
  })

  const getModuleIcon = (type: string) => {
    switch (type) {
      case "video":
        return PlayCircle
      case "game":
        return Gamepad2
      case "quiz":
        return Target
      default:
        return BookOpen
    }
  }

  const getStatusIcon = (status: string, progress?: number) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "in_progress":
        return <div className="relative">
          <PlayCircle className="h-5 w-5 text-blue-500" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full"></div>
        </div>
      case "locked":
        return <Lock className="h-5 w-5 text-gray-400" />
      default:
        return <PlayCircle className="h-5 w-5 text-gray-600" />
    }
  }

  const handleModuleClick = (module: LearningModule) => {
    if (module.status === "locked") {
      return
    }
    onStartModule(module.id)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold flex items-center justify-center gap-2 flex-wrap">
          <BookOpen className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
          <span>Learning Modules</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base px-4">
          Master disaster preparedness through interactive videos, 3D simulations, and gamified quizzes.
          Earn points, unlock badges, and build your safety expertise.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <div className="flex items-center justify-center gap-1 sm:gap-2 mb-2">
              <Trophy className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-500" />
              <span className="font-semibold text-sm sm:text-base">850</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground">Total Points</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <div className="flex items-center justify-center gap-1 sm:gap-2 mb-2">
              <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-500" />
              <span className="font-semibold text-sm sm:text-base">12/15</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground">Completed</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <div className="flex items-center justify-center gap-1 sm:gap-2 mb-2">
              <Award className="h-4 w-4 sm:h-5 sm:w-5 text-purple-500" />
              <span className="font-semibold text-sm sm:text-base">7</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground">Badges</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <div className="flex items-center justify-center gap-1 sm:gap-2 mb-2">
              <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500" />
              <span className="font-semibold text-sm sm:text-base">5</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground">Day Streak</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Tabs */}
      <Tabs defaultValue="modules" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="modules">All Modules</TabsTrigger>
          <TabsTrigger value="paths">Learning Paths</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
        </TabsList>

        <TabsContent value="modules" className="space-y-6">
          {/* Filters */}
          <div className="flex flex-col gap-4 p-3 sm:p-4 bg-muted rounded-lg">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex flex-col gap-2">
                <span className="text-sm font-medium">Category:</span>
                <div className="flex flex-wrap gap-1 sm:gap-2">
                  {categories.map(category => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category)}
                      className="capitalize text-xs sm:text-sm"
                    >
                      {category === "all" ? "All" : category}
                    </Button>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-sm font-medium">Difficulty:</span>
                <div className="flex flex-wrap gap-1 sm:gap-2">
                  {difficulties.map(difficulty => (
                    <Button
                      key={difficulty}
                      variant={selectedDifficulty === difficulty ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedDifficulty(difficulty)}
                      className="capitalize text-xs sm:text-sm"
                    >
                      {difficulty === "all" ? "All" : difficulty}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Module Grid */}
          <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {sortedModules.map((module) => {
              const CategoryIcon = categoryIcons[module.category]
              const TypeIcon = getModuleIcon(module.type)
              const isLocked = module.status === "locked"
              const isCompleted = module.status === "completed"
              const inProgress = module.progress && module.progress > 0

              return (
                <Card 
                  key={module.id}
                  className={`group cursor-pointer transition-all hover:shadow-lg ${
                    isLocked ? "opacity-60" : "hover:scale-105"
                  }`}
                  onClick={() => handleModuleClick(module)}
                >
                  <CardHeader className="space-y-3 p-4 sm:p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <CategoryIcon className={`h-4 w-4 sm:h-5 sm:w-5 ${categoryColors[module.category]}`} />
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${difficultyColors[module.difficulty]}`}
                        >
                          {module.difficulty}
                        </Badge>
                      </div>
                      {getStatusIcon(module.status, module.progress)}
                    </div>
                    
                    <div>
                      <CardTitle className="text-base sm:text-lg group-hover:text-primary transition-colors">
                        {module.title}
                      </CardTitle>
                      <CardDescription className="mt-2 text-sm">
                        {module.description}
                      </CardDescription>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4 p-4 sm:p-6 pt-0">
                    {/* Progress Bar */}
                    {inProgress && (
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-xs sm:text-sm text-muted-foreground">Progress</span>
                          <span className="text-xs sm:text-sm font-medium">{module.progress}%</span>
                        </div>
                        <Progress value={module.progress} className="h-2" />
                      </div>
                    )}

                    {/* Module Info */}
                    <div className="flex items-center justify-between text-xs sm:text-sm text-muted-foreground">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                          <span>{module.estimatedTime}min</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 sm:h-4 sm:w-4" />
                          <span>{module.points}pts</span>
                        </div>
                      </div>
                      <TypeIcon className="h-3 w-3 sm:h-4 sm:w-4" />
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {module.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {module.tags.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{module.tags.length - 3}
                        </Badge>
                      )}
                    </div>

                    {/* Action Button */}
                    <Button 
                      className="w-full text-sm"
                      variant={isLocked ? "ghost" : isCompleted ? "outline" : "default"}
                      disabled={isLocked}
                    >
                      {isLocked ? (
                        <>
                          <Lock className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                          Locked
                        </>
                      ) : isCompleted ? (
                        <>
                          <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                          Review
                        </>
                      ) : inProgress ? (
                        <>
                          <Play className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                          Continue
                        </>
                      ) : (
                        <>
                          <Play className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                          Start Learning
                        </>
                      )}
                      <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 ml-auto" />
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="paths">
          <div className="text-center py-8">
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Learning Paths</h3>
            <p className="text-muted-foreground">
              Structured learning paths to guide your disaster preparedness journey.
            </p>
          </div>
        </TabsContent>

        <TabsContent value="achievements">
          <div className="text-center py-8">
            <Trophy className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Achievements & Badges</h3>
            <p className="text-muted-foreground">
              Track your progress and unlock special badges and achievements.
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}