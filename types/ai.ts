export interface SafetyAnalysisResult {
  overallRisk: 'CRITICAL' | 'WARNING' | 'OPERATIONAL';
  confidence: number;
  equipmentDetected: string[];
  safetyIssues: Array<{
    type: 'CRITICAL' | 'WARNING' | 'INFO';
    description: string;
    location?: string;
    recommendation: string;
  }>;
  complianceStatus: {
    fireExtinguishers: boolean;
    exitSigns: boolean;
    emergencyLighting: boolean;
    firstAidKit: boolean;
  };
  recommendations: string[];
  timestamp: string;
}

export interface AnalysisRequest {
  imageData: string;
  analysisType?: 'safety' | 'equipment' | 'compliance';
}

export interface AnalysisResponse {
  success: boolean;
  data?: SafetyAnalysisResult;
  error?: string;
}