"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Brain, CheckCircle, AlertCircle, Lightbulb } from "lucide-react"

interface AIAssessmentProps {
  scenario: string
  onComplete: (assessment: AIAssessmentResult) => void
}

interface AIAssessmentResult {
  score: number
  feedback: string
  strengths: string[]
  improvements: string[]
  recommendations: string[]
}

export function AIAssessment({ scenario, onComplete }: AIAssessmentProps) {
  const [response, setResponse] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [assessment, setAssessment] = useState<AIAssessmentResult | null>(null)

  const analyzeResponse = async () => {
    setIsAnalyzing(true)

    // Simulate AI analysis with realistic delay
    await new Promise((resolve) => setTimeout(resolve, 3000))

    // Mock AI assessment based on response content
    const wordCount = response.split(" ").length
    const hasKeywords = /evacuate|safety|emergency|help|alert|call|exit|procedure/i.test(response)
    const isDetailed = wordCount > 50
    const isStructured = response.includes("1.") || response.includes("First") || response.includes("Then")

    let score = 60 // Base score
    if (hasKeywords) score += 20
    if (isDetailed) score += 15
    if (isStructured) score += 5

    const mockAssessment: AIAssessmentResult = {
      score: Math.min(score, 100),
      feedback: `Your response demonstrates ${score >= 80 ? "excellent" : score >= 70 ? "good" : "basic"} understanding of emergency procedures. ${hasKeywords ? "You correctly identified key safety actions." : "Consider including more specific safety terminology."} ${isStructured ? "Your structured approach shows clear thinking under pressure." : "Try organizing your response in clear steps."}`,
      strengths: [
        ...(hasKeywords ? ["Identified key safety actions"] : []),
        ...(isDetailed ? ["Provided detailed response"] : []),
        ...(isStructured ? ["Used structured approach"] : []),
        "Showed awareness of emergency protocols",
      ],
      improvements: [
        ...(wordCount < 30 ? ["Provide more detailed explanations"] : []),
        ...(!hasKeywords ? ["Include specific safety terminology"] : []),
        ...(!isStructured ? ["Organize response in clear steps"] : []),
        "Consider multiple scenarios and contingencies",
      ],
      recommendations: [
        "Practice emergency scenarios regularly",
        "Review institutional emergency procedures",
        "Learn about different types of disasters",
        "Understand evacuation routes and assembly points",
      ],
    }

    setAssessment(mockAssessment)
    setIsAnalyzing(false)
    onComplete(mockAssessment)
  }

  if (assessment) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            AI Assessment Results
          </CardTitle>
          <CardDescription>Your emergency response has been analyzed using AI</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">{assessment.score}/100</div>
            <Badge variant={assessment.score >= 80 ? "default" : assessment.score >= 70 ? "secondary" : "destructive"}>
              {assessment.score >= 80 ? "Excellent" : assessment.score >= 70 ? "Good" : "Needs Improvement"}
            </Badge>
            <Progress value={assessment.score} className="mt-4" />
          </div>

          <div>
            <h4 className="font-semibold mb-2">AI Feedback</h4>
            <p className="text-muted-foreground">{assessment.feedback}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                Strengths
              </h4>
              <ul className="space-y-1">
                {assessment.strengths.map((strength, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                    <CheckCircle className="h-3 w-3 text-green-600 mt-0.5 flex-shrink-0" />
                    {strength}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-orange-600" />
                Areas for Improvement
              </h4>
              <ul className="space-y-1">
                {assessment.improvements.map((improvement, index) => (
                  <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                    <AlertCircle className="h-3 w-3 text-orange-600 mt-0.5 flex-shrink-0" />
                    {improvement}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-blue-600" />
              Recommendations
            </h4>
            <ul className="space-y-1">
              {assessment.recommendations.map((recommendation, index) => (
                <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                  <Lightbulb className="h-3 w-3 text-blue-600 mt-0.5 flex-shrink-0" />
                  {recommendation}
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          AI-Powered Assessment
        </CardTitle>
        <CardDescription>Describe how you would respond to this emergency scenario</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 bg-muted rounded-lg">
          <h4 className="font-semibold mb-2">Scenario:</h4>
          <p className="text-sm">{scenario}</p>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">Your Response:</label>
          <Textarea
            placeholder="Describe step-by-step what you would do in this situation..."
            value={response}
            onChange={(e) => setResponse(e.target.value)}
            rows={6}
            className="resize-none"
          />
          <p className="text-xs text-muted-foreground mt-1">Minimum 30 words recommended for detailed analysis</p>
        </div>

        <Button onClick={analyzeResponse} disabled={response.length < 10 || isAnalyzing} className="w-full">
          {isAnalyzing ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Analyzing Response...
            </>
          ) : (
            <>
              <Brain className="mr-2 h-4 w-4" />
              Analyze with AI
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
