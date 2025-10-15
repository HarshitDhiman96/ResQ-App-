"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { Navbar } from "@/components/layout/navbar"
import { EnhancedAIAssessment } from "@/components/ai/enhanced-ai-assessment"
import { ThemeProvider } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, ArrowLeft, RefreshCw } from "lucide-react"

const scenarios = [
  {
    id: "fire-classroom",
    title: "Classroom Fire Emergency",
    description: "You are in a classroom when the fire alarm goes off and you smell smoke coming from the hallway.",
    difficulty: "easy",
    category: "Fire Safety",
  },
  {
    id: "earthquake-library",
    title: "Earthquake in Library",
    description:
      "You are studying in the library when you feel strong earthquake tremors. Books are falling from shelves and people are panicking.",
    difficulty: "medium",
    category: "Earthquake",
  },
  {
    id: "flood-dormitory",
    title: "Flash Flood Warning",
    description:
      "Heavy rains have caused flooding around your dormitory. Water levels are rising rapidly and evacuation may be necessary.",
    difficulty: "medium",
    category: "Flood",
  },
  {
    id: "medical-emergency",
    title: "Medical Emergency",
    description:
      "A fellow student has collapsed in the cafeteria and appears to be unconscious. There are no staff members immediately visible.",
    difficulty: "hard",
    category: "Medical Emergency",
  },
]

export default function AssessmentPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const [selectedScenario, setSelectedScenario] = useState<(typeof scenarios)[0] | null>(null)
  const [assessmentComplete, setAssessmentComplete] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
      return
    }

    if (user?.role !== "student") {
      router.push("/")
      return
    }
  }, [isAuthenticated, user, router])

  const handleAssessmentComplete = (result: any) => {
    setAssessmentComplete(true)
  }

  const resetAssessment = () => {
    setSelectedScenario(null)
    setAssessmentComplete(false)
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <div className="min-h-screen bg-background">
        <Navbar />

        <main className="container mx-auto px-4 py-6">
          <div className="mb-6">
            <Button variant="ghost" onClick={() => router.push("/student")} className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>

            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold mb-2 flex items-center justify-center gap-2">
                <Brain className="h-8 w-8 text-primary" />
                AI Emergency Assessment
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Test your emergency response skills with AI-powered scenario analysis. Get personalized feedback on your
                disaster preparedness knowledge.
              </p>
            </div>
          </div>

          {!selectedScenario ? (
            <div className="max-w-4xl mx-auto">
              <h2 className="text-xl font-semibold mb-4">Choose a Scenario</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {scenarios.map((scenario) => (
                  <Card key={scenario.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg">{scenario.title}</CardTitle>
                        <Badge
                          variant={
                            scenario.difficulty === "easy"
                              ? "secondary"
                              : scenario.difficulty === "medium"
                                ? "default"
                                : "destructive"
                          }
                        >
                          {scenario.difficulty}
                        </Badge>
                      </div>
                      <CardDescription>{scenario.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline">{scenario.category}</Badge>
                        <Button onClick={() => setSelectedScenario(scenario)}>Start Assessment</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-semibold">{selectedScenario.title}</h2>
                  <Badge
                    variant={
                      selectedScenario.difficulty === "easy"
                        ? "secondary"
                        : selectedScenario.difficulty === "medium"
                          ? "default"
                          : "destructive"
                    }
                  >
                    {selectedScenario.difficulty}
                  </Badge>
                </div>
                <Badge variant="outline" className="mb-4">
                  {selectedScenario.category}
                </Badge>
              </div>

              <EnhancedAIAssessment scenario={selectedScenario.description} onComplete={handleAssessmentComplete} />

              {assessmentComplete && (
                <div className="mt-6 flex gap-2">
                  <Button onClick={resetAssessment} variant="outline" className="flex-1 bg-transparent">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Try Another Scenario
                  </Button>
                  <Button onClick={() => router.push("/student")} className="flex-1">
                    Back to Dashboard
                  </Button>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </ThemeProvider>
  )
}
