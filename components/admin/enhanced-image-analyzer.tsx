"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  Upload, 
  Camera, 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  Brain, 
  Shield, 
  Eye,
  FileImage,
  Trash2,
  BarChart3
} from "lucide-react"
import { 
  analyzeSafetyFeatures, 
  initializeAIModel, 
  generateComplianceReport,
  type SafetyAnalysisResult 
} from "@/lib/ai-safety-analysis"
import { toast } from "sonner"

interface UploadedImage {
  id: string
  file: File
  url: string
  analysis?: SafetyAnalysisResult
  isAnalyzing: boolean
}

export function EnhancedImageAnalyzer() {
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([])
  const [isModelInitialized, setIsModelInitialized] = useState(false)
  const [isInitializingModel, setIsInitializingModel] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const [activeTab, setActiveTab] = useState("upload")

  // Initialize AI model
  const handleInitializeModel = async () => {
    setIsInitializingModel(true)
    try {
      await initializeAIModel()
      setIsModelInitialized(true)
      toast.success("AI Model Initialized", {
        description: "Safety analysis system is ready for use."
      })
    } catch (error) {
      toast.error("Failed to initialize AI model", {
        description: "Please try again or contact support."
      })
    } finally {
      setIsInitializingModel(false)
    }
  }

  // Handle file uploads
  const handleFileUpload = useCallback(async (files: FileList | File[]) => {
    const fileArray = Array.from(files)
    const imageFiles = fileArray.filter(file => file.type.startsWith('image/'))
    
    if (imageFiles.length === 0) {
      toast.error("No valid image files selected")
      return
    }

    const newImages: UploadedImage[] = imageFiles.map(file => ({
      id: Math.random().toString(36).substring(7),
      file,
      url: URL.createObjectURL(file),
      isAnalyzing: false
    }))

    setUploadedImages(prev => [...prev, ...newImages])
    
    toast.success(`${imageFiles.length} image(s) uploaded successfully`, {
      description: "Ready for safety analysis"
    })
  }, [])

  // Handle drag and drop
  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    handleFileUpload(e.dataTransfer.files)
  }, [handleFileUpload])

  // Analyze single image
  const analyzeImage = async (imageId: string) => {
    if (!isModelInitialized) {
      toast.error("Please initialize the AI model first")
      return
    }

    setUploadedImages(prev => prev.map(img => 
      img.id === imageId ? { ...img, isAnalyzing: true } : img
    ))

    try {
      const image = uploadedImages.find(img => img.id === imageId)
      if (!image) return

      const analysis = await analyzeSafetyFeatures(image.file)
      
      setUploadedImages(prev => prev.map(img => 
        img.id === imageId 
          ? { ...img, analysis, isAnalyzing: false }
          : img
      ))

      toast.success("Analysis Complete", {
        description: `Safety score: ${analysis.overallScore}% - Risk level: ${analysis.riskLevel}`
      })
    } catch (error) {
      setUploadedImages(prev => prev.map(img => 
        img.id === imageId ? { ...img, isAnalyzing: false } : img
      ))
      toast.error("Analysis failed", {
        description: "Please try again or check the image format."
      })
    }
  }

  // Remove image
  const removeImage = (imageId: string) => {
    setUploadedImages(prev => {
      const imageToRemove = prev.find(img => img.id === imageId)
      if (imageToRemove) {
        URL.revokeObjectURL(imageToRemove.url)
      }
      return prev.filter(img => img.id !== imageId)
    })
  }

  // Get risk level color
  const getRiskLevelColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'LOW': return 'text-green-600 bg-green-50 border-green-200'
      case 'MEDIUM': return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'HIGH': return 'text-red-600 bg-red-50 border-red-200'
      default: return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  // Generate compliance report
  const analyzedImages = uploadedImages.filter(img => img.analysis)
  const complianceReport = analyzedImages.length > 0 
    ? generateComplianceReport(analyzedImages.map(img => img.analysis!))
    : null

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">AI Safety Analysis</h2>
          <p className="text-muted-foreground">
            Upload images of your facility for AI-powered safety compliance analysis
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant={isModelInitialized ? "default" : "secondary"} className="px-3 py-1">
            <Brain className="w-4 h-4 mr-1" />
            AI Model {isModelInitialized ? "Ready" : "Not Initialized"}
          </Badge>
          {!isModelInitialized && (
            <Button 
              onClick={handleInitializeModel} 
              disabled={isInitializingModel}
              className="flex items-center gap-2"
            >
              {isInitializingModel ? (
                <>
                  <div className="w-4 h-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Initializing...
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4" />
                  Initialize AI
                </>
              )}
            </Button>
          )}
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="upload" className="flex items-center gap-2">
            <Upload className="w-4 h-4" />
            Upload Images
          </TabsTrigger>
          <TabsTrigger value="results" className="flex items-center gap-2">
            <Eye className="w-4 h-4" />
            Analysis Results
          </TabsTrigger>
          <TabsTrigger value="report" className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            Compliance Report
          </TabsTrigger>
        </TabsList>

        {/* Upload Tab */}
        <TabsContent value="upload" className="space-y-4">
          {/* Upload Area */}
          <Card 
            className={`border-2 border-dashed transition-colors ${
              dragOver ? 'border-blue-400 bg-blue-50' : 'border-gray-300'
            }`}
            onDragOver={(e) => {
              e.preventDefault()
              setDragOver(true)
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
          >
            <CardContent className="flex flex-col items-center justify-center p-8 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Camera className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Upload Safety Images</h3>
              <p className="text-gray-600 mb-4 max-w-md">
                Drag and drop images here, or click to select files. 
                Supported formats: JPG, PNG, WebP
              </p>
              <Button 
                onClick={() => {
                  const input = document.createElement('input')
                  input.type = 'file'
                  input.multiple = true
                  input.accept = 'image/*'
                  input.onchange = (e) => {
                    const files = (e.target as HTMLInputElement).files
                    if (files) handleFileUpload(files)
                  }
                  input.click()
                }}
                className="flex items-center gap-2"
              >
                <FileImage className="w-4 h-4" />
                Select Images
              </Button>
            </CardContent>
          </Card>

          {/* Uploaded Images Grid */}
          {uploadedImages.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Uploaded Images ({uploadedImages.length})</CardTitle>
                <CardDescription>
                  {analyzedImages.length} analyzed, {uploadedImages.filter(img => img.isAnalyzing).length} analyzing
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {uploadedImages.map((image) => (
                    <div key={image.id} className="relative group">
                      <div className="aspect-square rounded-lg overflow-hidden border bg-gray-100">
                        <img 
                          src={image.url} 
                          alt={image.file.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      {/* Analysis Controls */}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="flex gap-2">
                          {!image.analysis && !image.isAnalyzing && (
                            <Button 
                              size="sm" 
                              onClick={() => analyzeImage(image.id)}
                              disabled={!isModelInitialized}
                            >
                              <Brain className="w-3 h-3 mr-1" />
                              Analyze
                            </Button>
                          )}
                          <Button 
                            size="sm" 
                            variant="destructive"
                            onClick={() => removeImage(image.id)}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>

                      {/* Status Badge */}
                      <div className="absolute top-2 right-2">
                        {image.isAnalyzing && (
                          <Badge variant="secondary">
                            <div className="w-3 h-3 animate-spin rounded-full border-2 border-blue-600 border-t-transparent mr-1" />
                            Analyzing
                          </Badge>
                        )}
                        {image.analysis && (
                          <Badge className={getRiskLevelColor(image.analysis.riskLevel)}>
                            {image.analysis.riskLevel} RISK
                          </Badge>
                        )}
                      </div>

                      <p className="text-xs text-gray-600 mt-1 truncate">
                        {image.file.name}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Results Tab */}
        <TabsContent value="results">
          {analyzedImages.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                <Eye className="w-16 h-16 text-gray-400 mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Analysis Results</h3>
                <p className="text-gray-600">
                  Upload and analyze images to see detailed safety compliance results.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {analyzedImages.map((image) => (
                <Card key={image.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{image.file.name}</CardTitle>
                        <CardDescription>
                          Analyzed on {image.analysis!.analysisTimestamp.toLocaleString()}
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">
                            {image.analysis!.overallScore}%
                          </div>
                          <div className="text-xs text-gray-600">Safety Score</div>
                        </div>
                        <Badge className={getRiskLevelColor(image.analysis!.riskLevel)}>
                          {image.analysis!.riskLevel} RISK
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-6">
                      {/* Image Preview */}
                      <div className="space-y-2">
                        <h4 className="font-medium">Image</h4>
                        <div className="aspect-square rounded-lg overflow-hidden border">
                          <img 
                            src={image.url} 
                            alt={image.file.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>

                      {/* Safety Features */}
                      <div className="space-y-2">
                        <h4 className="font-medium">Detected Safety Features</h4>
                        <ScrollArea className="h-40">
                          <div className="space-y-2">
                            {image.analysis!.safetyFeatures.map((feature, index) => (
                              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                <div className="flex items-center gap-2">
                                  {feature.detected ? (
                                    <CheckCircle className="w-4 h-4 text-green-600" />
                                  ) : (
                                    <XCircle className="w-4 h-4 text-red-600" />
                                  )}
                                  <span className="text-sm">{feature.name}</span>
                                </div>
                                <span className="text-xs text-gray-600">
                                  {Math.round(feature.confidence * 100)}%
                                </span>
                              </div>
                            ))}
                          </div>
                        </ScrollArea>
                      </div>

                      {/* Recommendations */}
                      <div className="space-y-2">
                        <h4 className="font-medium">Recommendations</h4>
                        <ScrollArea className="h-40">
                          <div className="space-y-2">
                            {image.analysis!.recommendations.map((rec, index) => (
                              <Alert key={index} className="text-xs">
                                <AlertTriangle className="h-3 w-3" />
                                <AlertDescription className="text-xs">
                                  {rec}
                                </AlertDescription>
                              </Alert>
                            ))}
                          </div>
                        </ScrollArea>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Report Tab */}
        <TabsContent value="report">
          {complianceReport ? (
            <div className="grid gap-4">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-blue-600">
                      {complianceReport.overallCompliance}%
                    </div>
                    <p className="text-xs text-gray-600">Overall Compliance</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-green-600">
                      {complianceReport.passedImages}
                    </div>
                    <p className="text-xs text-gray-600">Images Passed</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-red-600">
                      {complianceReport.failedImages}
                    </div>
                    <p className="text-xs text-gray-600">Images Failed</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-2xl font-bold text-purple-600">
                      {complianceReport.averageScore}%
                    </div>
                    <p className="text-xs text-gray-600">Average Score</p>
                  </CardContent>
                </Card>
              </div>

              {/* Common Issues */}
              <Card>
                <CardHeader>
                  <CardTitle>Most Common Issues</CardTitle>
                  <CardDescription>
                    Areas that need attention across your facility
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {complianceReport.commonIssues.map((issue, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-yellow-50 rounded border border-yellow-200">
                        <AlertTriangle className="w-4 h-4 text-yellow-600" />
                        <span className="text-sm">{issue}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                <BarChart3 className="w-16 h-16 text-gray-400 mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Compliance Data</h3>
                <p className="text-gray-600">
                  Analyze images to generate a comprehensive compliance report.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}