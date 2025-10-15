"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Puzzle, Trophy, Star, Clock } from "lucide-react"

interface PuzzleGame {
  id: string
  title: string
  type: "drag-drop" | "sequence" | "matching" | "scenario"
  difficulty: "easy" | "medium" | "hard"
  category: "fire" | "earthquake" | "flood" | "general"
  description: string
  points: number
  timeLimit: number
  completed: boolean
  score?: number
}

const mockPuzzles: PuzzleGame[] = [
  {
    id: "1",
    title: "Fire Evacuation Route",
    type: "drag-drop",
    difficulty: "easy",
    category: "fire",
    description: "Drag and arrange the correct evacuation steps in order",
    points: 50,
    timeLimit: 120,
    completed: true,
    score: 85,
  },
  {
    id: "2",
    title: "Earthquake Safety Kit",
    type: "matching",
    difficulty: "medium",
    category: "earthquake",
    description: "Match emergency supplies with their uses",
    points: 75,
    timeLimit: 180,
    completed: false,
  },
  {
    id: "3",
    title: "Flood Response Sequence",
    type: "sequence",
    difficulty: "hard",
    category: "flood",
    description: "Arrange flood response actions in correct priority order",
    points: 100,
    timeLimit: 240,
    completed: false,
  },
  {
    id: "4",
    title: "Emergency Scenario",
    type: "scenario",
    difficulty: "medium",
    category: "general",
    description: "Navigate through a multi-step emergency scenario",
    points: 80,
    timeLimit: 300,
    completed: false,
  },
]

interface DisasterPuzzlesProps {
  onStartPuzzle: (puzzleId: string) => void
}

export function DisasterPuzzles({ onStartPuzzle }: DisasterPuzzlesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  const categories = [
    { id: "all", label: "All Puzzles", icon: "🧩" },
    { id: "fire", label: "Fire Safety", icon: "🔥" },
    { id: "earthquake", label: "Earthquake", icon: "🌍" },
    { id: "flood", label: "Flood Safety", icon: "🌊" },
    { id: "general", label: "General", icon: "⚠️" },
  ]

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "hard":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "drag-drop":
        return "🎯"
      case "sequence":
        return "📋"
      case "matching":
        return "🔗"
      case "scenario":
        return "🎭"
      default:
        return "🧩"
    }
  }

  const filteredPuzzles =
    selectedCategory === "all" ? mockPuzzles : mockPuzzles.filter((puzzle) => puzzle.category === selectedCategory)

  const completedPuzzles = mockPuzzles.filter((p) => p.completed).length
  const totalPoints = mockPuzzles.filter((p) => p.completed).reduce((sum, p) => sum + (p.score || 0), 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Puzzle className="h-5 w-5 text-primary" />
          Disaster Response Puzzles
        </CardTitle>
        <CardDescription>Learn through interactive games and earn points</CardDescription>

        {/* Progress Stats */}
        <div className="flex items-center gap-4 pt-2">
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-yellow-500" />
            <span className="text-sm font-medium">{totalPoints} Points</span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="h-4 w-4 text-blue-500" />
            <span className="text-sm font-medium">
              {completedPuzzles}/{mockPuzzles.length} Completed
            </span>
          </div>
        </div>

        <Progress value={(completedPuzzles / mockPuzzles.length) * 100} className="mt-2" />
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 max-w-full">
          {categories.map((category) => (
            <Badge
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              className="cursor-pointer text-xs whitespace-nowrap"
              onClick={() => setSelectedCategory(category.id)}
            >
              <span className="mr-1">{category.icon}</span>
              {category.label}
            </Badge>
          ))}
        </div>

        {/* Puzzle Grid */}
        <div className="grid gap-3 md:grid-cols-2">
          {filteredPuzzles.map((puzzle) => (
            <div
              key={puzzle.id}
              className={`border rounded-lg p-4 space-y-3 transition-colors ${
                puzzle.completed
                  ? "bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800"
                  : "hover:bg-muted/50"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="space-y-2 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{getTypeIcon(puzzle.type)}</span>
                    <h4 className="font-medium text-sm truncate">{puzzle.title}</h4>
                    {puzzle.completed && <Star className="h-4 w-4 text-yellow-500 flex-shrink-0" />}
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{puzzle.description}</p>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <Badge className={getDifficultyColor(puzzle.difficulty)} variant="outline">
                      {puzzle.difficulty}
                    </Badge>
                    <div className="flex items-center gap-1 whitespace-nowrap">
                      <Clock className="h-3 w-3" />
                      {Math.floor(puzzle.timeLimit / 60)}m
                    </div>
                    <div className="flex items-center gap-1 whitespace-nowrap">
                      <Trophy className="h-3 w-3" />
                      {puzzle.points}pts
                    </div>
                  </div>
                </div>
              </div>

              {puzzle.completed ? (
                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <span className="font-medium text-green-600">Score: {puzzle.score}%</span>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => onStartPuzzle(puzzle.id)}>
                    Play Again
                  </Button>
                </div>
              ) : (
                <Button size="sm" className="w-full" onClick={() => onStartPuzzle(puzzle.id)}>
                  Start Puzzle
                </Button>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
