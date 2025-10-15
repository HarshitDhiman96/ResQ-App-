export interface LearningModule {
  id: string
  title: string
  description: string
  category: "fire" | "earthquake" | "flood" | "medical" | "evacuation" | "general"
  type: "video" | "quiz" | "game" | "mixed"
  difficulty: "beginner" | "intermediate" | "advanced"
  estimatedTime: number // in minutes
  points: number
  prerequisites?: string[] // IDs of required modules
  status: "locked" | "available" | "in_progress" | "completed"
  progress?: number // percentage
  videoUrl?: string
  thumbnailUrl?: string
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface VideoModule extends LearningModule {
  type: "video"
  videoUrl: string
  duration: number
  chapters?: VideoChapter[]
  transcript?: string
  subtitles?: string[]
}

export interface VideoChapter {
  id: string
  title: string
  startTime: number // seconds
  endTime: number
  description?: string
}

export interface GameModule extends LearningModule {
  type: "game"
  gameType: "3d_quiz" | "simulation" | "puzzle" | "memory"
  scenes?: GameScene[]
  objectives: string[]
  rewards: GameReward[]
}

export interface GameScene {
  id: string
  name: string
  description: string
  type: "disaster_scene" | "safety_check" | "evacuation" | "quiz_environment"
  environment: string // 3D scene identifier
  interactions: SceneInteraction[]
}

export interface SceneInteraction {
  id: string
  type: "click" | "drag" | "speak" | "select"
  target: string
  action: string
  feedback: string
  points: number
}

export interface GameReward {
  type: "points" | "badge" | "unlock"
  value: number | string
  condition: string
}

export interface LearningProgress {
  userId: string
  moduleId: string
  status: "not_started" | "in_progress" | "completed"
  progress: number
  timeSpent: number // in seconds
  lastAccessed: string
  attempts: number
  bestScore?: number
  achievements: string[]
  notes?: string[]
}

export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  category: string
  rarity: "common" | "rare" | "epic" | "legendary"
  criteria: BadgeCriteria
  points: number
  unlockedAt?: string
}

export interface BadgeCriteria {
  type: "complete_modules" | "score_threshold" | "streak" | "time_based" | "category_master"
  value: number
  modules?: string[]
  category?: string
}

export interface UserRewards {
  userId: string
  totalPoints: number
  level: number
  currentStreak: number
  longestStreak: number
  badges: Badge[]
  achievements: Achievement[]
  rank: number
  weeklyPoints: number
  monthlyPoints: number
}

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  unlockedAt: string
  points: number
}

export interface LeaderboardEntry {
  userId: string
  userName: string
  avatar?: string
  points: number
  level: number
  badges: number
  rank: number
  institution: string
  weeklyPoints: number
  monthlyPoints: number
}

export interface LearningPath {
  id: string
  name: string
  description: string
  modules: string[]
  category: string
  estimatedTime: number
  difficulty: "beginner" | "intermediate" | "advanced"
  prerequisites?: string[]
  rewards: GameReward[]
}

export interface QuizGameQuestion {
  id: string
  question: string
  type: "multiple_choice" | "drag_drop" | "3d_interaction" | "voice_response"
  options?: string[]
  correctAnswer: any
  explanation: string
  scene?: string
  interactions?: SceneInteraction[]
  timeLimit: number
  points: number
  difficulty: "easy" | "medium" | "hard"
}

export interface GameSession {
  id: string
  moduleId: string
  userId: string
  startTime: string
  endTime?: string
  currentScene: number
  score: number
  lives: number
  powerUps: string[]
  progress: Record<string, any>
  interactions: SessionInteraction[]
}

export interface SessionInteraction {
  timestamp: string
  sceneId: string
  interactionType: string
  success: boolean
  timeToComplete: number
  pointsEarned: number
}