"use client"

// AI Safety Analysis Service for detecting safety features in images
// Note: This is a simulation of AI analysis. In production, you would integrate with
// actual computer vision APIs like Google Vision API, AWS Rekognition, or custom models

export interface SafetyFeature {
  name: string
  confidence: number
  detected: boolean
  coordinates?: {
    x: number
    y: number
    width: number
    height: number
  }
}

export interface SafetyAnalysisResult {
  overallScore: number
  safetyFeatures: SafetyFeature[]
  recommendations: string[]
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH'
  analysisTimestamp: Date
  imageUrl?: string
}

// Safety features we're looking for
const SAFETY_FEATURES = {
  'fire-extinguisher': {
    keywords: ['fire extinguisher', 'extinguisher', 'fire safety'],
    weight: 25,
    required: true
  },
  'emergency-exit': {
    keywords: ['exit', 'emergency exit', 'fire exit', 'emergency door'],
    weight: 25,
    required: true
  },
  'first-aid': {
    keywords: ['first aid', 'medical kit', 'first aid kit', 'medical box'],
    weight: 15,
    required: false
  },
  'smoke-detector': {
    keywords: ['smoke detector', 'fire alarm', 'smoke alarm'],
    weight: 20,
    required: true
  },
  'emergency-lighting': {
    keywords: ['emergency light', 'emergency lighting', 'exit light'],
    weight: 10,
    required: false
  },
  'cctv-camera': {
    keywords: ['camera', 'cctv', 'security camera', 'surveillance'],
    weight: 5,
    required: false
  }
}

// Initialize AI Analysis (simulation)
let isModelLoaded = false

// Simulate AI model initialization
export const initializeAIModel = async (): Promise<void> => {
  try {
    console.log('Initializing AI safety analysis model...')
    
    // Much faster model loading simulation (500ms instead of 2000ms)
    await new Promise(resolve => setTimeout(resolve, 500))
    
    console.log('AI safety analysis model loaded successfully')
    isModelLoaded = true
  } catch (error) {
    console.error('Failed to load AI model:', error)
    throw new Error('Failed to initialize AI safety analysis model')
  }
}

// Analyze image for safety features
export const analyzeSafetyFeatures = async (imageFile: File): Promise<SafetyAnalysisResult> => {
  if (!isModelLoaded) {
    await initializeAIModel()
  }

  try {
    console.log('Starting safety analysis for image:', imageFile.name)
    
    // Convert file to image element for processing
    const imageUrl = URL.createObjectURL(imageFile)
    const img = new Image()
    
    return new Promise((resolve, reject) => {
      img.onload = async () => {
        try {
          const analysis = await performSafetyAnalysis(img, imageUrl)
          URL.revokeObjectURL(imageUrl) // Clean up
          resolve(analysis)
        } catch (error) {
          URL.revokeObjectURL(imageUrl)
          reject(error)
        }
      }
      
      img.onerror = () => {
        URL.revokeObjectURL(imageUrl)
        reject(new Error('Failed to load image for analysis'))
      }
      
      img.src = imageUrl
    })
  } catch (error) {
    console.error('Safety analysis failed:', error)
    throw new Error('Failed to analyze image for safety features')
  }
}

// Perform the actual safety analysis
const performSafetyAnalysis = async (image: HTMLImageElement, imageUrl: string): Promise<SafetyAnalysisResult> => {
  // For demo purposes, we'll simulate AI analysis with much faster processing
  
  console.log('Performing AI safety analysis...')
  
  // Much faster analysis time (800ms instead of 3000ms)
  await new Promise(resolve => setTimeout(resolve, 800))
  
  // Simulate detected safety features (in production, this would come from AI model)
  const detectedFeatures = simulateFeatureDetection()
  
  // Calculate overall safety score
  const overallScore = calculateSafetyScore(detectedFeatures)
  
  // Generate recommendations
  const recommendations = generateRecommendations(detectedFeatures)
  
  // Determine risk level
  const riskLevel = determineRiskLevel(overallScore, detectedFeatures)
  
  return {
    overallScore,
    safetyFeatures: detectedFeatures,
    recommendations,
    riskLevel,
    analysisTimestamp: new Date(),
    imageUrl
  }
}

// Simulate AI feature detection (replace with real AI in production)
const simulateFeatureDetection = (): SafetyFeature[] => {
  const features: SafetyFeature[] = []
  
  Object.entries(SAFETY_FEATURES).forEach(([featureKey, featureConfig]) => {
    // Simulate random detection with some probability
    const detected = Math.random() > 0.3 // 70% chance of detection
    const confidence = detected ? 0.6 + Math.random() * 0.4 : 0.1 + Math.random() * 0.3
    
    features.push({
      name: featureKey.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()),
      confidence,
      detected: detected && confidence > 0.5,
      coordinates: detected ? {
        x: Math.random() * 800,
        y: Math.random() * 600,
        width: 50 + Math.random() * 100,
        height: 50 + Math.random() * 100
      } : undefined
    })
  })
  
  return features
}

// Calculate overall safety score
const calculateSafetyScore = (features: SafetyFeature[]): number => {
  let totalScore = 0
  let maxPossibleScore = 0
  
  Object.entries(SAFETY_FEATURES).forEach(([featureKey, featureConfig]) => {
    const feature = features.find(f => 
      f.name.toLowerCase().replace(' ', '-') === featureKey
    )
    
    maxPossibleScore += featureConfig.weight
    
    if (feature && feature.detected) {
      totalScore += featureConfig.weight * feature.confidence
    }
  })
  
  return Math.round((totalScore / maxPossibleScore) * 100)
}

// Generate safety recommendations
const generateRecommendations = (features: SafetyFeature[]): string[] => {
  const recommendations: string[] = []
  
  Object.entries(SAFETY_FEATURES).forEach(([featureKey, featureConfig]) => {
    const feature = features.find(f => 
      f.name.toLowerCase().replace(' ', '-') === featureKey
    )
    
    if (!feature || !feature.detected) {
      if (featureConfig.required) {
        recommendations.push(
          `⚠️ Critical: Install ${featureKey.replace('-', ' ')} in visible and accessible locations`
        )
      } else {
        recommendations.push(
          `💡 Recommended: Consider adding ${featureKey.replace('-', ' ')} for enhanced safety`
        )
      }
    } else if (feature.confidence < 0.7) {
      recommendations.push(
        `🔍 Review: ${feature.name} detected but may need better visibility or positioning`
      )
    }
  })
  
  // Add general recommendations
  if (recommendations.length === 0) {
    recommendations.push('✅ Great job! All essential safety features are properly detected')
    recommendations.push('💡 Consider regular maintenance and visibility checks of safety equipment')
  }
  
  return recommendations
}

// Determine risk level based on score and critical features
const determineRiskLevel = (score: number, features: SafetyFeature[]): 'LOW' | 'MEDIUM' | 'HIGH' => {
  // Check for critical missing features
  const criticalFeatures = ['fire-extinguisher', 'emergency-exit', 'smoke-detector']
  const missingCritical = criticalFeatures.filter(key => {
    const feature = features.find(f => 
      f.name.toLowerCase().replace(' ', '-') === key
    )
    return !feature || !feature.detected
  })
  
  if (missingCritical.length >= 2 || score < 40) {
    return 'HIGH'
  } else if (missingCritical.length === 1 || score < 70) {
    return 'MEDIUM'
  } else {
    return 'LOW'
  }
}

// Batch analysis for multiple images
export const analyzeBatchSafetyFeatures = async (imageFiles: File[]): Promise<SafetyAnalysisResult[]> => {
  console.log(`Starting batch analysis for ${imageFiles.length} images`)
  
  const results: SafetyAnalysisResult[] = []
  
  for (const file of imageFiles) {
    try {
      const result = await analyzeSafetyFeatures(file)
      results.push(result)
    } catch (error) {
      console.error(`Failed to analyze ${file.name}:`, error)
      // Add error result
      results.push({
        overallScore: 0,
        safetyFeatures: [],
        recommendations: [`❌ Failed to analyze ${file.name}`],
        riskLevel: 'HIGH',
        analysisTimestamp: new Date()
      })
    }
  }
  
  return results
}

// Get safety compliance report
export const generateComplianceReport = (analyses: SafetyAnalysisResult[]): {
  overallCompliance: number
  totalImages: number
  passedImages: number
  failedImages: number
  commonIssues: string[]
  averageScore: number
} => {
  const totalImages = analyses.length
  const passedImages = analyses.filter(a => a.riskLevel === 'LOW').length
  const failedImages = analyses.filter(a => a.riskLevel === 'HIGH').length
  
  const averageScore = analyses.reduce((sum, a) => sum + a.overallScore, 0) / totalImages
  const overallCompliance = (passedImages / totalImages) * 100
  
  // Find common issues
  const allRecommendations = analyses.flatMap(a => a.recommendations)
  const issueCount: Record<string, number> = {}
  
  allRecommendations.forEach(rec => {
    const key = rec.split(':')[0] // Get the prefix like "⚠️ Critical"
    issueCount[key] = (issueCount[key] || 0) + 1
  })
  
  const commonIssues = Object.entries(issueCount)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5)
    .map(([issue, count]) => `${issue} (${count} occurrences)`)
  
  return {
    overallCompliance: Math.round(overallCompliance),
    totalImages,
    passedImages,
    failedImages,
    commonIssues,
    averageScore: Math.round(averageScore)
  }
}