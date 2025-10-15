"use client"

import React, { useState } from 'react';
import { Camera, Upload, AlertTriangle, CheckCircle, Info, Shield, FileImage } from 'lucide-react';
import type { SafetyAnalysisResult } from '@/types/ai';

const AIImagesPage = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<SafetyAnalysisResult | null>(null);
  const [error, setError] = useState<string>('');

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setError('');
      setAnalysisResult(null);
    } else {
      setError('Please select a valid image file');
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setError('');
      setAnalysisResult(null);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setError('Please select an image first');
      return;
    }

    setIsAnalyzing(true);
    setError('');

    try {
      // Convert file to base64
      const reader = new FileReader();
      reader.onloadend = async () => {
        const imageData = reader.result as string;
        
        const response = await fetch('/api/ai-analysis', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            imageData,
            analysisType: 'safety'
          }),
        });

        const result = await response.json();
        
        if (result.success) {
          setAnalysisResult(result.data);
        } else {
          setError(result.error || 'Analysis failed');
        }
      };
      
      reader.readAsDataURL(selectedFile);
    } catch (err) {
      setError('Failed to analyze image. Please try again.');
      console.error('Analysis error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'CRITICAL': return 'text-red-600 bg-red-100';
      case 'WARNING': return 'text-yellow-600 bg-yellow-100';
      case 'OPERATIONAL': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getIssueIcon = (type: string) => {
    switch (type) {
      case 'CRITICAL': return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'WARNING': return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'INFO': return <Info className="w-5 h-5 text-blue-500" />;
      default: return <Info className="w-5 h-5 text-gray-500" />;
    }
  };

  const renderAnalysisResults = () => {
    if (!analysisResult) return null;

    return (
      <div className="mt-8 space-y-6">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Analysis Results</h2>
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(analysisResult.overallRisk)}`}>
              {analysisResult.overallRisk}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Equipment Detected */}
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center">
                <Shield className="w-5 h-5 mr-2 text-blue-500" />
                Equipment Detected
              </h3>
              <ul className="space-y-2">
                {analysisResult.equipmentDetected.map((equipment, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                    <span>{equipment}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Compliance Status */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Compliance Status</h3>
              <div className="space-y-2">
                {Object.entries(analysisResult.complianceStatus).map(([item, status]) => (
                  <div key={item} className="flex items-center justify-between">
                    <span className="capitalize">{item.replace(/([A-Z])/g, ' $1').trim()}</span>
                    <span className={`flex items-center ${status ? 'text-green-600' : 'text-red-600'}`}>
                      {status ? (
                        <CheckCircle className="w-4 h-4 mr-1" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 mr-1" />
                      )}
                      {status ? 'Compliant' : 'Non-compliant'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Safety Issues */}
          {analysisResult.safetyIssues.length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-3">Safety Issues</h3>
              <div className="space-y-3">
                {analysisResult.safetyIssues.map((issue, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-start">
                      {getIssueIcon(issue.type)}
                      <div className="ml-3 flex-1">
                        <p className="font-medium">{issue.description}</p>
                        {issue.location && (
                          <p className="text-sm text-gray-600 mt-1">Location: {issue.location}</p>
                        )}
                        <p className="text-sm text-blue-600 mt-2">
                          <strong>Recommendation:</strong> {issue.recommendation}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommendations */}
          {analysisResult.recommendations.length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-3">General Recommendations</h3>
              <ul className="space-y-2">
                {analysisResult.recommendations.map((recommendation, index) => (
                  <li key={index} className="flex items-start">
                    <Info className="w-4 h-4 mr-2 mt-0.5 text-blue-500" />
                    <span>{recommendation}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 pt-4 border-t">
            <p className="text-sm text-gray-500">
              Analysis completed at {new Date(analysisResult.timestamp).toLocaleString()}
              {analysisResult.confidence && (
                <span> • Confidence: {Math.round(analysisResult.confidence * 100)}%</span>
              )}
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-full">
              <Camera className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Safety Analysis</h1>
          <p className="text-lg text-gray-600">
            Upload an image of your safety equipment or area for AI-powered analysis
          </p>
        </div>

        {/* Upload Area */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div
            className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
          >
            {previewUrl ? (
              <div className="space-y-4">
                <img
                  src={previewUrl}
                  alt="Selected"
                  className="max-w-full max-h-64 mx-auto rounded-lg shadow-md"
                />
                <p className="text-sm text-gray-600">{selectedFile?.name}</p>
              </div>
            ) : (
              <div className="space-y-4">
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <div>
                  <p className="text-lg text-gray-600">Drop your image here, or click to select</p>
                  <p className="text-sm text-gray-500">Supports JPG, PNG, GIF up to 10MB</p>
                </div>
              </div>
            )}
            
            <input
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
              id="image-upload"
            />
            <label
              htmlFor="image-upload"
              className="mt-4 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 cursor-pointer transition-colors"
            >
              <FileImage className="w-4 h-4 mr-2" />
              Select Image
            </label>
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
              {error}
            </div>
          )}

          {selectedFile && (
            <div className="mt-6 flex justify-center">
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Camera className="w-4 h-4 mr-2" />
                    Analyze Safety
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Results */}
        {renderAnalysisResults()}
      </div>
    </div>
  );
};

export default AIImagesPage;