"use client"

import { useState, useRef, useEffect, Suspense } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { OrbitControls, Text, Box, Sphere, Cylinder, Environment, PerspectiveCamera } from "@react-three/drei"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Trophy, 
  Star, 
  Clock, 
  ArrowLeft, 
  CheckCircle, 
  X,
  Gamepad2,
  Target,
  Zap,
  Fire,
  Heart
} from "lucide-react"
import { toast } from "@/hooks/use-toast"
import * as THREE from "three"
import type { QuizGameQuestion, GameSession } from "@/types/learning"

// Mock 3D quiz data
const mockQuizQuestions: QuizGameQuestion[] = [
  {
    id: "fire-scene-1",
    question: "You discover a small fire in the kitchen. What should you do first?",
    type: "3d_interaction",
    scene: "kitchen_fire",
    options: [
      "Turn off the gas/electrical source",
      "Pour water on the fire",
      "Open windows for ventilation",
      "Run away immediately"
    ],
    correctAnswer: 0,
    explanation: "Always turn off the source first to prevent the fire from spreading, then use appropriate extinguishing method.",
    timeLimit: 30,
    points: 20,
    difficulty: "easy",
    interactions: [
      {
        id: "gas_valve",
        type: "click",
        target: "gas_valve_model",
        action: "turn_off",
        feedback: "Great! You turned off the gas source first.",
        points: 15
      },
      {
        id: "extinguisher",
        type: "click", 
        target: "fire_extinguisher",
        action: "use",
        feedback: "Perfect! Now use the fire extinguisher.",
        points: 5
      }
    ]
  },
  {
    id: "earthquake-scene-1",
    question: "During an earthquake, you're in a classroom. What's the safest action?",
    type: "3d_interaction",
    scene: "classroom_earthquake",
    options: [
      "Run outside immediately",
      "Drop, Cover, and Hold under desk",
      "Stand in doorway",
      "Hide under window"
    ],
    correctAnswer: 1,
    explanation: "Drop, Cover, and Hold is the recommended action during earthquakes to protect from falling objects.",
    timeLimit: 25,
    points: 25,
    difficulty: "medium",
    interactions: [
      {
        id: "desk_cover",
        type: "click",
        target: "classroom_desk",
        action: "take_cover",
        feedback: "Excellent! You took proper cover under the desk.",
        points: 20
      }
    ]
  },
  {
    id: "evacuation-scene-1",
    question: "Navigate to the nearest emergency exit during a building evacuation.",
    type: "3d_interaction",
    scene: "building_evacuation",
    options: [],
    correctAnswer: "emergency_exit",
    explanation: "Always use the nearest emergency exit and avoid elevators during evacuations.",
    timeLimit: 45,
    points: 30,
    difficulty: "hard",
    interactions: [
      {
        id: "exit_path",
        type: "click",
        target: "exit_sign",
        action: "navigate",
        feedback: "Great navigation! You found the emergency exit.",
        points: 25
      }
    ]
  }
]

// 3D Scene Components
function FireScene({ onInteraction, currentQuestion }: { onInteraction: (id: string) => void, currentQuestion: QuizGameQuestion }) {
  const kitchenRef = useRef<THREE.Group>()
  const fireRef = useRef<THREE.Group>()
  const [gasValveClicked, setGasValveClicked] = useState(false)

  useFrame((state) => {
    if (fireRef.current) {
      fireRef.current.rotation.y += 0.02
      fireRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 3) * 0.1)
    }
  })

  const handleGasValveClick = () => {
    setGasValveClicked(true)
    onInteraction("gas_valve")
  }

  const handleExtinguisherClick = () => {
    if (gasValveClicked) {
      onInteraction("extinguisher")
    } else {
      toast({
        title: "Turn off gas first!",
        description: "You should turn off the gas source before using the extinguisher.",
        variant: "destructive"
      })
    }
  }

  return (
    <group ref={kitchenRef}>
      {/* Kitchen Counter */}
      <Box position={[0, -1, 0]} args={[8, 0.2, 4]} onClick={() => {}}>
        <meshStandardMaterial color="#8B4513" />
      </Box>
      
      {/* Stove */}
      <Box position={[-2, -0.5, 0]} args={[1.5, 0.8, 1.2]}>
        <meshStandardMaterial color="#C0C0C0" />
      </Box>
      
      {/* Fire Effect */}
      <group ref={fireRef} position={[-2, 0.2, 0]}>
        {[...Array(5)].map((_, i) => (
          <Sphere key={i} position={[Math.random() * 0.3 - 0.15, Math.random() * 0.5, Math.random() * 0.3 - 0.15]} args={[0.1]}>
            <meshBasicMaterial color={i % 2 === 0 ? "#FF4500" : "#FF6347"} />
          </Sphere>
        ))}
      </group>
      
      {/* Gas Valve */}
      <Cylinder 
        position={[-3, -0.8, -1]} 
        args={[0.1, 0.1, 0.3]} 
        rotation={[Math.PI / 2, 0, 0]}
        onClick={handleGasValveClick}
      >
        <meshStandardMaterial color={gasValveClicked ? "#00FF00" : "#FF0000"} />
      </Cylinder>
      
      {/* Fire Extinguisher */}
      <Cylinder 
        position={[2, -0.2, -1.5]} 
        args={[0.15, 0.15, 0.8]}
        onClick={handleExtinguisherClick}
      >
        <meshStandardMaterial color="#FF0000" />
      </Cylinder>
      
      {/* Labels */}
      <Text position={[-3, -0.3, -1]} fontSize={0.2} color="white">
        Gas Valve
      </Text>
      <Text position={[2, 0.5, -1.5]} fontSize={0.2} color="white">
        Fire Extinguisher
      </Text>
    </group>
  )
}

function EarthquakeScene({ onInteraction }: { onInteraction: (id: string) => void }) {
  const classroomRef = useRef<THREE.Group>()
  const [isShaking, setIsShaking] = useState(true)

  useFrame((state) => {
    if (classroomRef.current && isShaking) {
      classroomRef.current.position.x = Math.sin(state.clock.elapsedTime * 8) * 0.05
      classroomRef.current.position.y = Math.sin(state.clock.elapsedTime * 12) * 0.03
    }
  })

  const handleDeskClick = () => {
    setIsShaking(false)
    onInteraction("desk_cover")
  }

  return (
    <group ref={classroomRef}>
      {/* Floor */}
      <Box position={[0, -1.5, 0]} args={[10, 0.1, 8]}>
        <meshStandardMaterial color="#D2B48C" />
      </Box>
      
      {/* Desks */}
      {[...Array(6)].map((_, i) => (
        <group key={i} position={[(-2 + (i % 3) * 2), -1, (-1 + Math.floor(i / 3) * 2)]}>
          <Box args={[1.2, 0.8, 0.6]} position={[0, -0.6, 0]} onClick={handleDeskClick}>
            <meshStandardMaterial color="#8B4513" />
          </Box>
          <Box args={[0.8, 0.03, 0.4]} position={[0, -0.2, 0]}>
            <meshStandardMaterial color="#654321" />
          </Box>
        </group>
      ))}
      
      {/* Falling objects simulation */}
      {isShaking && [...Array(3)].map((_, i) => (
        <Box key={`falling-${i}`} position={[Math.random() * 4 - 2, 2 - (i * 0.5), Math.random() * 4 - 2]} args={[0.2, 0.2, 0.2]}>
          <meshStandardMaterial color="#FF6B6B" />
        </Box>
      ))}
      
      <Text position={[0, 0.5, 0]} fontSize={0.3} color="#FF0000">
        {isShaking ? "EARTHQUAKE!" : "TAKE COVER!"}
      </Text>
    </group>
  )
}

function EvacuationScene({ onInteraction }: { onInteraction: (id: string) => void }) {
  const [playerPosition, setPlayerPosition] = useState<[number, number, number]>([0, 0, 0])

  const handleExitClick = () => {
    onInteraction("exit_path")
  }

  return (
    <group>
      {/* Building Interior */}
      <Box position={[0, 0, -4]} args={[8, 6, 0.2]}>
        <meshStandardMaterial color="#E0E0E0" />
      </Box>
      
      {/* Hallway */}
      <Box position={[0, -1.5, 0]} args={[8, 0.1, 8]}>
        <meshStandardMaterial color="#A0A0A0" />
      </Box>
      
      {/* Emergency Exit */}
      <Box position={[3.5, 0.5, -3.8]} args={[1, 2, 0.3]} onClick={handleExitClick}>
        <meshStandardMaterial color="#00FF00" />
      </Box>
      
      {/* Exit Sign */}
      <Text position={[3.5, 2, -3.5]} fontSize={0.3} color="#00FF00">
        EXIT
      </Text>
      
      {/* Player representation */}
      <Cylinder position={playerPosition} args={[0.3, 0.3, 1.6]}>
        <meshStandardMaterial color="#4A90E2" />
      </Cylinder>
      
      {/* Obstacles */}
      <Box position={[-2, -0.5, -1]} args={[1, 1, 1]}>
        <meshStandardMaterial color="#8B4513" />
      </Box>
      <Box position={[1, -0.5, 1]} args={[1, 1, 1]}>
        <meshStandardMaterial color="#8B4513" />
      </Box>
    </group>
  )
}

interface GameSceneProps {
  currentQuestion: QuizGameQuestion
  onInteraction: (interactionId: string) => void
}

function GameScene({ currentQuestion, onInteraction }: GameSceneProps) {
  const sceneComponents = {
    kitchen_fire: <FireScene onInteraction={onInteraction} currentQuestion={currentQuestion} />,
    classroom_earthquake: <EarthquakeScene onInteraction={onInteraction} />,
    building_evacuation: <EvacuationScene onInteraction={onInteraction} />
  }

  return (
    <group>
      {sceneComponents[currentQuestion.scene as keyof typeof sceneComponents] || <group />}
      <Environment preset="sunset" />
    </group>
  )
}

interface GamifiedQuizProps {
  moduleId: string
  onComplete?: (results: any) => void
  onBackToDashboard?: () => void
}

export function GamifiedQuiz({ 
  moduleId, 
  onComplete, 
  onBackToDashboard 
}: GamifiedQuizProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [gameSession, setGameSession] = useState<GameSession>({
    id: Date.now().toString(),
    moduleId,
    userId: "user-1",
    startTime: new Date().toISOString(),
    currentScene: 0,
    score: 0,
    lives: 3,
    powerUps: [],
    progress: {},
    interactions: []
  })
  const [timeLeft, setTimeLeft] = useState(30)
  const [isCompleted, setIsCompleted] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [interactionComplete, setInteractionComplete] = useState(false)

  const currentQuestion = mockQuizQuestions[currentQuestionIndex]

  useEffect(() => {
    if (currentQuestion && !isCompleted) {
      setTimeLeft(currentQuestion.timeLimit)
      setSelectedAnswer(null)
      setInteractionComplete(false)
      
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleTimeUp()
            return 0
          }
          return prev - 1
        })
      }, 1000)

      return () => clearInterval(timer)
    }
  }, [currentQuestionIndex, isCompleted])

  const handleInteraction = (interactionId: string) => {
    const interaction = currentQuestion.interactions?.find(i => i.id === interactionId)
    if (!interaction) return

    const newInteraction = {
      timestamp: new Date().toISOString(),
      sceneId: currentQuestion.scene || "",
      interactionType: interaction.type,
      success: true,
      timeToComplete: currentQuestion.timeLimit - timeLeft,
      pointsEarned: interaction.points
    }

    setGameSession(prev => ({
      ...prev,
      score: prev.score + interaction.points,
      interactions: [...prev.interactions, newInteraction]
    }))

    setInteractionComplete(true)
    
    toast({
      title: "Great interaction!",
      description: interaction.feedback,
    })

    // Auto advance after interaction in 3D scenes
    setTimeout(() => {
      handleNextQuestion()
    }, 2000)
  }

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
  }

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null && !interactionComplete) return

    const isCorrect = selectedAnswer === currentQuestion.correctAnswer || interactionComplete
    const points = isCorrect ? currentQuestion.points : 0

    setGameSession(prev => ({
      ...prev,
      score: prev.score + points,
      lives: isCorrect ? prev.lives : prev.lives - 1
    }))

    if (isCorrect) {
      toast({
        title: "Correct! 🎉",
        description: `You earned ${points} points!`,
      })
    } else {
      toast({
        title: "Incorrect",
        description: currentQuestion.explanation,
        variant: "destructive"
      })
    }

    setTimeout(() => {
      handleNextQuestion()
    }, 2000)
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < mockQuizQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
    } else {
      completeQuiz()
    }
  }

  const handleTimeUp = () => {
    setGameSession(prev => ({
      ...prev,
      lives: prev.lives - 1
    }))
    
    toast({
      title: "Time's up!",
      description: "Moving to next question...",
      variant: "destructive"
    })

    setTimeout(() => {
      handleNextQuestion()
    }, 1000)
  }

  const completeQuiz = () => {
    const finalSession = {
      ...gameSession,
      endTime: new Date().toISOString()
    }
    
    setGameSession(finalSession)
    setIsCompleted(true)
    setShowResults(true)
    
    onComplete?.(finalSession)
  }

  const progress = ((currentQuestionIndex + 1) / mockQuizQuestions.length) * 100

  if (showResults) {
    return (
      <Card className="max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2 text-2xl">
            <Trophy className="h-8 w-8 text-yellow-500" />
            Quiz Complete!
          </CardTitle>
          <CardDescription>
            Great job completing the 3D disaster response simulation!
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-4 bg-muted rounded-lg">
              <div className="text-3xl font-bold text-primary">{gameSession.score}</div>
              <p className="text-sm text-muted-foreground">Total Points</p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <div className="text-3xl font-bold text-green-500">{gameSession.lives}</div>
              <p className="text-sm text-muted-foreground">Lives Left</p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <div className="text-3xl font-bold text-blue-500">{gameSession.interactions.length}</div>
              <p className="text-sm text-muted-foreground">Interactions</p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <div className="text-3xl font-bold text-purple-500">
                {Math.round((gameSession.score / (mockQuizQuestions.reduce((sum, q) => sum + q.points, 0))) * 100)}%
              </div>
              <p className="text-sm text-muted-foreground">Accuracy</p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold">Performance Summary:</h3>
            {gameSession.interactions.map((interaction, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <p className="font-medium">Scene {index + 1}</p>
                  <p className="text-sm text-muted-foreground">
                    {interaction.interactionType} interaction
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="font-medium">+{interaction.pointsEarned} pts</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-4">
            <Button onClick={onBackToDashboard} variant="outline" className="flex-1">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            <Button onClick={() => window.location.reload()} className="flex-1">
              <Gamepad2 className="h-4 w-4 mr-2" />
              Play Again
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBackToDashboard}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Modules
        </Button>
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="flex items-center gap-1">
            <Heart className="h-4 w-4" />
            {gameSession.lives} Lives
          </Badge>
          <Badge variant="outline" className="flex items-center gap-1">
            <Star className="h-4 w-4" />
            {gameSession.score} Points
          </Badge>
        </div>
      </div>

      {/* Progress */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">
              Question {currentQuestionIndex + 1} of {mockQuizQuestions.length}
            </span>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span className="text-sm font-medium">{timeLeft}s</span>
            </div>
          </div>
          <Progress value={progress} />
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* 3D Scene */}
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-0">
              <div className="aspect-video bg-black rounded-lg overflow-hidden">
                <Canvas>
                  <PerspectiveCamera makeDefault position={[0, 2, 8]} />
                  <ambientLight intensity={0.5} />
                  <directionalLight position={[10, 10, 5]} intensity={1} />
                  <Suspense fallback={null}>
                    <GameScene 
                      currentQuestion={currentQuestion} 
                      onInteraction={handleInteraction}
                    />
                  </Suspense>
                  <OrbitControls enablePan={false} maxPolarAngle={Math.PI / 2} />
                </Canvas>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Question Panel */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Scenario Challenge
              </CardTitle>
              <CardDescription>
                Interact with the 3D scene to respond to the emergency
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-muted rounded-lg">
                <h3 className="font-semibold mb-2">{currentQuestion.question}</h3>
                {currentQuestion.type === "3d_interaction" ? (
                  <p className="text-sm text-muted-foreground">
                    Click on objects in the 3D scene to interact with them.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {currentQuestion.options?.map((option, index) => (
                      <Button
                        key={index}
                        variant={selectedAnswer === index ? "default" : "outline"}
                        className="w-full text-left justify-start"
                        onClick={() => handleAnswerSelect(index)}
                      >
                        {String.fromCharCode(65 + index)}. {option}
                      </Button>
                    ))}
                  </div>
                )}
              </div>

              {currentQuestion.type !== "3d_interaction" && (
                <Button 
                  onClick={handleSubmitAnswer} 
                  disabled={selectedAnswer === null}
                  className="w-full"
                >
                  Submit Answer
                </Button>
              )}

              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Difficulty: {currentQuestion.difficulty}</span>
                <span>{currentQuestion.points} points</span>
              </div>
            </CardContent>
          </Card>

          {/* Interactions Guide */}
          {currentQuestion.interactions && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Interaction Guide</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {currentQuestion.interactions.map((interaction) => (
                    <div key={interaction.id} className="flex items-center gap-2 text-sm">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="capitalize">{interaction.type}</span>
                      <span className="text-muted-foreground">
                        on {interaction.target.replace('_', ' ')}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}