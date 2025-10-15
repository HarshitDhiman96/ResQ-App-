"use client"

import React from 'react';
import { Shield, BarChart, AlertCircle, Target, ArrowLeft, TrendingUp, Activity, CheckCircle } from 'lucide-react';
import Link from 'next/link';

const RiskAssessmentPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center text-amber-600 hover:text-amber-700">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Home
            </Link>
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-amber-600" />
              <h1 className="text-2xl font-bold text-gray-900">Risk Assessment</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
            <Shield className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Risk Assessment Tools
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Advanced tools to assess and mitigate potential disaster risks through comprehensive analysis and strategic planning.
          </p>
        </div>
      </section>

      {/* Risk Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Risk Categories</h2>
            <p className="text-xl text-gray-600">Comprehensive assessment across all risk dimensions</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                category: "Natural Disasters",
                icon: "🌪️",
                riskLevel: "High",
                probability: "75%",
                impact: "Critical",
                risks: ["Earthquakes", "Floods", "Hurricanes", "Wildfires", "Landslides"],
                color: "from-red-400 to-red-600",
                bgColor: "bg-red-50",
                textColor: "text-red-700"
              },
              {
                category: "Human-Made Hazards",
                icon: "🏭",
                riskLevel: "Medium",
                probability: "45%",
                impact: "High",
                risks: ["Chemical spills", "Industrial accidents", "Transportation accidents", "Structural failures"],
                color: "from-orange-400 to-orange-600",
                bgColor: "bg-orange-50",
                textColor: "text-orange-700"
              },
              {
                category: "Technological Risks",
                icon: "💻",
                riskLevel: "Medium",
                probability: "60%",
                impact: "Medium",
                risks: ["Cyber attacks", "Power grid failures", "Communication breakdowns", "System malfunctions"],
                color: "from-blue-400 to-blue-600",
                bgColor: "bg-blue-50",
                textColor: "text-blue-700"
              },
              {
                category: "Health Emergencies",
                icon: "🦠",
                riskLevel: "High",
                probability: "70%",
                impact: "Critical",
                risks: ["Pandemics", "Disease outbreaks", "Food contamination", "Air quality issues"],
                color: "from-purple-400 to-purple-600",
                bgColor: "bg-purple-50",
                textColor: "text-purple-700"
              },
              {
                category: "Climate Change",
                icon: "🌡️",
                riskLevel: "High",
                probability: "85%",
                impact: "Critical",
                risks: ["Rising temperatures", "Sea level rise", "Extreme weather", "Ecosystem changes"],
                color: "from-green-400 to-green-600",
                bgColor: "bg-green-50",
                textColor: "text-green-700"
              },
              {
                category: "Social & Economic",
                icon: "👥",
                riskLevel: "Medium",
                probability: "55%",
                impact: "High",
                risks: ["Social unrest", "Economic collapse", "Supply chain disruption", "Mass migration"],
                color: "from-indigo-400 to-indigo-600",
                bgColor: "bg-indigo-50",
                textColor: "text-indigo-700"
              }
            ].map((category, index) => (
              <div
                key={index}
                className={`${category.bgColor} p-6 rounded-2xl border hover:shadow-lg transition-all duration-300`}
              >
                <div className={`bg-gradient-to-r ${category.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <span className="text-2xl">{category.icon}</span>
                </div>
                
                <div className="text-center mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{category.category}</h3>
                  <div className="flex justify-center space-x-2 text-sm">
                    <span className={`${category.bgColor.replace('50', '100')} ${category.textColor} px-2 py-1 rounded-full font-medium`}>
                      {category.riskLevel} Risk
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div className="text-center">
                    <div className="font-semibold text-gray-900">Probability</div>
                    <div className={category.textColor}>{category.probability}</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-gray-900">Impact</div>
                    <div className={category.textColor}>{category.impact}</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  {category.risks.map((risk, riskIndex) => (
                    <div key={riskIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-amber-500 rounded-full mr-3"></div>
                      {risk}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment Process */}
      <section className="py-16 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Assessment Process</h2>
            <p className="text-xl text-gray-600">Systematic approach to identifying and analyzing risks</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: "1",
                icon: Target,
                title: "Risk Identification",
                description: "Systematic identification of potential hazards and threats",
                details: ["Hazard mapping", "Vulnerability analysis", "Historical data review", "Expert consultations"]
              },
              {
                step: "2",
                icon: BarChart,
                title: "Risk Analysis",
                description: "Detailed analysis of probability and potential impact",
                details: ["Probability calculation", "Impact assessment", "Risk modeling", "Scenario planning"]
              },
              {
                step: "3",
                icon: AlertCircle,
                title: "Risk Evaluation",
                description: "Evaluation against risk criteria and priority setting",
                details: ["Risk ranking", "Acceptability assessment", "Priority matrix", "Cost-benefit analysis"]
              },
              {
                step: "4",
                icon: CheckCircle,
                title: "Risk Mitigation",
                description: "Development of strategies to reduce or manage risks",
                details: ["Mitigation strategies", "Implementation planning", "Resource allocation", "Monitoring systems"]
              }
            ].map((step, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="text-center mb-4">
                  <div className="bg-amber-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-bold">{step.step}</span>
                  </div>
                  <step.icon className="h-8 w-8 text-amber-600 mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{step.description}</p>
                </div>
                
                <div className="space-y-2">
                  {step.details.map((detail, detailIndex) => (
                    <div key={detailIndex} className="flex items-center text-xs text-gray-600">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></div>
                      {detail}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment Tools */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Assessment Tools & Technologies</h2>
            <p className="text-xl text-gray-600">Advanced tools for comprehensive risk assessment</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                tool: "GIS Mapping",
                icon: "🗺️",
                description: "Geographic information systems for spatial risk analysis",
                capabilities: ["Hazard mapping", "Vulnerability zones", "Resource locations", "Evacuation routes"]
              },
              {
                tool: "AI Analytics",
                icon: "🤖",
                description: "Machine learning algorithms for predictive risk modeling",
                capabilities: ["Pattern recognition", "Predictive modeling", "Real-time analysis", "Trend forecasting"]
              },
              {
                tool: "Simulation Models",
                icon: "📊",
                description: "Advanced simulation tools for scenario testing",
                capabilities: ["Disaster scenarios", "Impact modeling", "Response testing", "Recovery planning"]
              },
              {
                tool: "Monitoring Systems",
                icon: "📡",
                description: "Real-time monitoring of environmental and safety parameters",
                capabilities: ["Environmental sensors", "Early warning", "Data collection", "Alert systems"]
              }
            ].map((tool, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-2xl hover:shadow-lg transition-all duration-300"
              >
                <div className="text-center mb-4">
                  <div className="text-3xl mb-3">{tool.icon}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{tool.tool}</h3>
                  <p className="text-gray-600 text-sm mb-4">{tool.description}</p>
                </div>
                
                <div className="space-y-2">
                  {tool.capabilities.map((capability, capIndex) => (
                    <div key={capIndex} className="flex items-center text-xs text-gray-600">
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></div>
                      {capability}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Risk Dashboard */}
      <section className="py-16 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Risk Assessment Dashboard</h2>
            <p className="text-xl text-gray-600">Real-time risk monitoring and analysis</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Current Risk Levels</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Natural Disasters</span>
                      <span className="font-bold text-red-600">High</span>
                    </div>
                    <div className="bg-gray-200 h-2 rounded-full">
                      <div className="bg-red-500 h-2 rounded-full w-[75%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Health Emergencies</span>
                      <span className="font-bold text-red-600">High</span>
                    </div>
                    <div className="bg-gray-200 h-2 rounded-full">
                      <div className="bg-red-500 h-2 rounded-full w-[70%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Technological</span>
                      <span className="font-bold text-orange-600">Medium</span>
                    </div>
                    <div className="bg-gray-200 h-2 rounded-full">
                      <div className="bg-orange-500 h-2 rounded-full w-[60%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Social & Economic</span>
                      <span className="font-bold text-orange-600">Medium</span>
                    </div>
                    <div className="bg-gray-200 h-2 rounded-full">
                      <div className="bg-orange-500 h-2 rounded-full w-[55%]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-8 rounded-2xl text-white">
              <h3 className="text-2xl font-bold mb-6">Assessment Statistics</h3>
              <div className="space-y-6">
                <div className="flex items-center">
                  <Activity className="h-6 w-6 mr-3" />
                  <div>
                    <div className="font-bold">150+ Assessments</div>
                    <div className="text-sm opacity-80">Completed this year</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <TrendingUp className="h-6 w-6 mr-3" />
                  <div>
                    <div className="font-bold">95% Accuracy</div>
                    <div className="text-sm opacity-80">Risk prediction rate</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 mr-3" />
                  <div>
                    <div className="font-bold">200+ Mitigations</div>
                    <div className="text-sm opacity-80">Risks successfully mitigated</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-amber-500 to-orange-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Start Risk Assessment Today</h2>
          <p className="text-xl mb-8 opacity-90">
            Use our advanced tools to identify, assess, and mitigate risks in your community
          </p>
          <Link
            href="/login"
            className="bg-white text-amber-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl inline-flex items-center"
          >
            Begin Assessment
            <Shield className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default RiskAssessmentPage;