"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Brain, CheckCircle, AlertCircle, Lightbulb, Upload, Camera, ImageIcon } from "lucide-react"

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
  imageAnalysis?: string
}

export function EnhancedAIAssessment({ scenario, onComplete }: AIAssessmentProps) {
  const [response, setResponse] = useState("")
  const [uploadedImages, setUploadedImages] = useState<File[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [assessment, setAssessment] = useState<AIAssessmentResult | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setUploadedImages((prev) => [...prev, ...files])
  }

  const removeImage = (index: number) => {
    setUploadedImages((prev) => prev.filter((_, i) => i !== index))
  }

  const analyzeResponse = async () => {
    setIsAnalyzing(true)

    // Simulate AI analysis with realistic delay
    await new Promise((resolve) => setTimeout(resolve, 4000))

    // Enhanced AI assessment with image analysis
    const wordCount = response.split(" ").length
    const hasKeywords = /evacuate|safety|emergency|help|alert|call|exit|procedure|first aid|shelter/i.test(response)
    const isDetailed = wordCount > 50
    const isStructured = response.includes("1.") || response.includes("First") || response.includes("Then")
    const hasImages = uploadedImages.length > 0

    let score = 60 // Base score
    if (hasKeywords) score += 20
    if (isDetailed) score += 15
    if (isStructured) score += 10
    if (hasImages) score += 15 // Bonus for visual evidence

    // Generate image analysis if images are uploaded
    let imageAnalysis = ""
    if (hasImages) {
      imageAnalysis = `Analyzed ${uploadedImages.length} image(s): The uploaded images show ${uploadedImages.length > 1 ? "multiple safety scenarios" : "a safety scenario"}. Good visual documentation of emergency procedures. ${uploadedImages.some((img) => img.name.toLowerCase().includes("exit")) ? "Exit routes clearly identified." : ""} ${uploadedImages.some((img) => img.name.toLowerCase().includes("kit")) ? "Emergency kit contents properly displayed." : ""}`
    }

    const mockAssessment: AIAssessmentResult = {
      score: Math.min(score, 100),
      feedback: `Your response demonstrates ${score >= 85 ? "excellent" : score >= 75 ? "very good" : score >= 65 ? "good" : "basic"} understanding of emergency procedures. ${hasKeywords ? "You correctly identified key safety actions." : "Consider including more specific safety terminology."} ${isStructured ? "Your structured approach shows clear thinking under pressure." : "Try organizing your response in clear steps."} ${hasImages ? "The visual documentation enhances your response significantly." : "Consider adding visual evidence to support your response."}`,
      strengths: [
        ...(hasKeywords ? ["Identified key safety actions"] : []),
        ...(isDetailed ? ["Provided comprehensive response"] : []),
        ...(isStructured ? ["Used structured approach"] : []),
        ...(hasImages ? ["Included visual documentation"] : []),
        "Showed awareness of emergency protocols",
      ],
      improvements: [
        ...(wordCount < 30 ? ["Provide more detailed explanations"] : []),
        ...(!hasKeywords ? ["Include specific safety terminology"] : []),
        ...(!isStructured ? ["Organize response in clear steps"] : []),
        ...(!hasImages ? ["Add visual evidence when possible"] : []),
        "Consider multiple scenarios and contingencies",
      ],
      recommendations: [
        "Practice emergency scenarios regularly",
        "Review institutional emergency procedures",
        "Learn about different types of disasters",
        "Understand evacuation routes and assembly points",
        "Keep emergency contact numbers handy",
        "Maintain an emergency kit",
      ],
      imageAnalysis,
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
            Enhanced AI Assessment Results
          </CardTitle>
          <CardDescription>Your emergency response has been analyzed using advanced AI</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">{assessment.score}/100</div>
            <Badge variant={assessment.score >= 85 ? "default" : assessment.score >= 75 ? "secondary" : "destructive"}>
              {assessment.score >= 85
                ? "Excellent"
                : assessment.score >= 75
                  ? "Very Good"
                  : assessment.score >= 65
                    ? "Good"
                    : "Needs Improvement"}
            </Badge>
            <Progress value={assessment.score} className="mt-4" />
          </div>

          <div>
            <h4 className="font-semibold mb-2">AI Feedback</h4>
            <p className="text-muted-foreground">{assessment.feedback}</p>
          </div>

          {assessment.imageAnalysis && (
            <div>
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-blue-600" />
                Image Analysis
              </h4>
              <p className="text-muted-foreground text-sm bg-blue-50 dark:bg-blue-950 p-3 rounded-lg">
                {assessment.imageAnalysis}
              </p>
            </div>
          )}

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
          Enhanced AI Assessment
        </CardTitle>
        <CardDescription>
          Describe your response and upload supporting images for comprehensive analysis
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 bg-muted rounded-lg">
          <h4 className="font-semibold mb-2">Scenario:</h4>
          <p className="text-sm">{scenario}</p>
        </div>

        <div>
          <Label className="text-sm font-medium mb-2 block">Your Response:</Label>
          <Textarea
            placeholder="Describe step-by-step what you would do in this situation..."
            value={response}
            onChange={(e) => setResponse(e.target.value)}
            rows={6}
            className="resize-none"
          />
          <p className="text-xs text-muted-foreground mt-1">Minimum 30 words recommended for detailed analysis</p>
        </div>

        <div>
          <Label className="text-sm font-medium mb-2 block">Supporting Images (Optional):</Label>
          <div className="space-y-3">
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()} className="flex-1">
                <Upload className="mr-2 h-4 w-4" />
                Upload Images
              </Button>
              <Button type="button" variant="outline" className="flex-1 bg-transparent">
                <Camera className="mr-2 h-4 w-4" />
                Take Photo
              </Button>
            </div>

            <Input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="hidden"
            />

            {uploadedImages.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {uploadedImages.map((file, index) => (
                  <div key={index} className="relative border rounded-lg p-2">
                    <div className="flex items-center gap-2">
                      <ImageIcon className="h-4 w-4 text-muted-foreground" />
                      <span className="text-xs truncate">{file.name}</span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeImage(index)}
                        className="ml-auto h-6 w-6 p-0"
                      >
                        ×
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Upload images of emergency equipment, evacuation routes, or safety procedures
          </p>
        </div>

        <Button onClick={analyzeResponse} disabled={response.length < 10 || isAnalyzing} className="w-full">
          {isAnalyzing ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Analyzing Response & Images...
            </>
          ) : (
            <>
              <Brain className="mr-2 h-4 w-4" />
              Analyze with Enhanced AI
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
