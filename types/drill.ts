export interface DrillStep {
  id: string
  title: string
  description: string
  instruction: string
  type: "action" | "decision" | "information"
  options?: string[]
  correctOption?: number
  timeLimit?: number
  points: number
}

export interface VirtualDrill {
  id: string
  title: string
  description: string
  type: "fire" | "earthquake" | "flood" | "general"
  difficulty: "easy" | "medium" | "hard"
  estimatedDuration: number
  steps: DrillStep[]
  totalPoints: number
  passingScore: number
  instructions: string[]
}

export interface DrillParticipation {
  id: string
  drillId: string
  userId: string
  startedAt: string
  completedAt?: string
  currentStep: number
  responses: Record<string, any>
  score: number
  timeSpent: number
  status: "in-progress" | "completed" | "abandoned"
}

export interface DrillProgress {
  currentStep: number
  responses: Record<string, any>
  startTime: number
  timeSpent: number
}
