"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Camera, Upload, CheckCircle, AlertTriangle, XCircle, Brain, Loader2, FileImage, Zap } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

interface SafetyItem {
  id: string
  category: string
  item: string
  status: "good" | "warning" | "critical"
  lastChecked: string
  nextCheck: string
  score: number
}

interface SafetyAssessmentProps {
  assessments: SafetyItem[]
  overallScore: number
  onUploadImage: () => void
  onScheduleAssessment: () => void
}

interface AIAnalysisResult {
  analysisId: string
  timestamp: string
  overallRiskLevel: "CRITICAL" | "WARNING" | "OPERATIONAL"
  criticalIssuesCount: number
  warningIssuesCount: number
  complianceScore: number
  fireExtinguishers: any[]
  firstAidKits: any[]
  emergencyExits: any[]
  emergencyLighting: any[]
  fireAlarms: any[]
  sprinklerHoseSystems: any[]
  safetySignage: any[]
  recommendations: string[]
}

export function SafetyAssessment({
  assessments,
  overallScore,
  onUploadImage,
  onScheduleAssessment,
}: SafetyAssessmentProps) {
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysisResult | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisError, setAnalysisError] = useState<string | null>(null)

  const handleAIAnalysis = async (file: File) => {
    setIsAnalyzing(true)
    setAnalysisError(null)
    
    try {
      const formData = new FormData()
      formData.append('file', file)
      
      const response = await fetch('/api/ai-analysis', { // Changed from '/api/safety-analysis' to '/api/ai-analysis'
        method: 'POST',
        body: formData,
      })
      
      if (!response.ok) {
        throw new Error('Analysis failed')
      }
      
      const data = await response.json()
      setAiAnalysis(data.analysis)
    } catch (error) {
      setAnalysisError('Failed to analyze image. Please try again.')
      console.error('AI Analysis error:', error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      handleAIAnalysis(file)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "good":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "critical":
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <AlertTriangle className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "good":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "warning":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "critical":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case "CRITICAL":
        return "bg-red-100 text-red-800 border-red-200"
      case "WARNING":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "OPERATIONAL":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const criticalItems = assessments.filter((item) => item.status === "critical").length
  const warningItems = assessments.filter((item) => item.status === "warning").length
  const goodItems = assessments.filter((item) => item.status === "good").length

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-orange-600" />
                AI Safety Assessment
              </CardTitle>
              <CardDescription>Upload images of safety equipment for AI-powered analysis</CardDescription>
            </div>
            <div className="flex gap-2">
              {/* AI Image Analyzer Link */}
              <Link href="/image-ai">
                <Button variant="outline" className="bg-gradient-to-r from-orange-100 to-red-100 hover:from-orange-200 hover:to-red-200 border-orange-300">
                  <Brain className="mr-2 h-4 w-4 text-orange-600" />
                  Advanced AI Analyzer
                </Button>
              </Link>
              
              <Button variant="outline" onClick={onUploadImage}>
                <Camera className="mr-2 h-4 w-4" />
                Upload Images
              </Button>
              <Button onClick={onScheduleAssessment} className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
                <Upload className="mr-2 h-4 w-4" />
                New Assessment
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* AI Image Upload Section */}
          <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-lg border border-orange-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-lg">
                  <Zap className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Quick AI Analysis</h3>
                  <p className="text-sm text-slate-600">Upload safety equipment images for instant AI assessment</p>
                </div>
              </div>
              <div className="flex gap-2">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="ai-upload"
                  disabled={isAnalyzing}
                />
                <label htmlFor="ai-upload">
                  <Button 
                    variant="outline" 
                    className="cursor-pointer bg-white hover:bg-orange-50"
                    disabled={isAnalyzing}
                    asChild
                  >
                    <span>
                      {isAnalyzing ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <FileImage className="mr-2 h-4 w-4" />
                      )}
                      {isAnalyzing ? 'Analyzing...' : 'Select Image'}
                    </span>
                  </Button>
                </label>
              </div>
            </div>

            {analysisError && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                <p className="text-red-800 text-sm">{analysisError}</p>
              </div>
            )}

            {aiAnalysis && (
              <div className="bg-white rounded-lg p-4 border border-orange-200">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-slate-900">AI Analysis Results</h4>
                  <Badge className={getRiskLevelColor(aiAnalysis.overallRiskLevel)}>
                    {aiAnalysis.overallRiskLevel}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600">{aiAnalysis.criticalIssuesCount}</div>
                    <div className="text-sm text-slate-600">Critical Issues</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-600">{aiAnalysis.warningIssuesCount}</div>
                    <div className="text-sm text-slate-600">Warnings</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">{aiAnalysis.complianceScore}%</div>
                    <div className="text-sm text-slate-600">Compliance Score</div>
                  </div>
                </div>

                {aiAnalysis.recommendations.length > 0 && (
                  <div>
                    <h5 className="font-medium text-slate-900 mb-2">AI Recommendations:</h5>
                    <ul className="space-y-1">
                      {aiAnalysis.recommendations.slice(0, 3).map((rec, index) => (
                        <li key={index} className="text-sm text-slate-700 flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Overall Score */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Overall Safety Score</h4>
              <span className="text-2xl font-bold text-primary">{overallScore}/100</span>
            </div>
            <Progress value={overallScore} className="h-3" />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>{goodItems} items in good condition</span>
              <span>
                {warningItems} warnings, {criticalItems} critical
              </span>
            </div>
          </div>

          {/* Assessment Items */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Recent Assessments</h4>
              <Link href="/image-ai">
                <Button variant="ghost" size="sm" className="text-orange-600 hover:text-orange-700 hover:bg-orange-50">
                  <Brain className="mr-1 h-3 w-3" />
                  Analyze More
                </Button>
              </Link>
            </div>
            {assessments.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  {getStatusIcon(item.status)}
                  <div>
                    <p className="font-medium text-sm">{item.item}</p>
                    <p className="text-xs text-muted-foreground">{item.category}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right text-sm">
                    <p className="font-medium">{item.score}%</p>
                    <p className="text-xs text-muted-foreground">Last: {item.lastChecked}</p>
                  </div>
                  <Badge className={getStatusColor(item.status)}>{item.status}</Badge>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t">
            <div className="text-center">
              <p className="text-sm font-medium">Next Scheduled Check</p>
              <p className="text-xs text-muted-foreground">December 20, 2024</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium">Items Requiring Attention</p>
              <p className="text-xs text-muted-foreground">{criticalItems + warningItems} items</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
