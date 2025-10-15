"use client"

import React from 'react';
import { Users, Network, MessageCircle, Radio, ArrowLeft, Phone, Mail, MapPin } from 'lucide-react';
import Link from 'next/link';

const CommunityNetworkPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center text-purple-600 hover:text-purple-700">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Home
            </Link>
            <div className="flex items-center space-x-2">
              <Users className="h-8 w-8 text-purple-600" />
              <h1 className="text-2xl font-bold text-gray-900">Community Network</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-purple-500 to-indigo-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
            <Users className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Community Network
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Connect with local emergency responders and community members to build a stronger, more resilient disaster response network.
          </p>
        </div>
      </section>

      {/* Network Components */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Network Components</h2>
            <p className="text-xl text-gray-600">Multiple stakeholders working together for community safety</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Emergency Responders",
                icon: "🚑",
                members: "500+",
                description: "Police, fire department, paramedics, and rescue teams",
                color: "from-red-400 to-red-600",
                connections: ["24/7 availability", "Rapid response", "Professional training", "Equipment access"]
              },
              {
                title: "Community Leaders",
                icon: "👥",
                members: "200+",
                description: "Local officials, school administrators, and organization heads",
                color: "from-blue-400 to-blue-600",
                connections: ["Strategic planning", "Resource coordination", "Public communication", "Policy implementation"]
              },
              {
                title: "Volunteer Network",
                icon: "🤝",
                members: "1500+",
                description: "Trained community volunteers and emergency response teams",
                color: "from-green-400 to-green-600",
                connections: ["Community support", "Local knowledge", "Additional manpower", "Neighborhood watch"]
              },
              {
                title: "Medical Personnel",
                icon: "⚕️",
                members: "300+",
                description: "Doctors, nurses, and medical first aid specialists",
                color: "from-teal-400 to-teal-600",
                connections: ["Medical expertise", "Triage support", "Health monitoring", "Emergency care"]
              },
              {
                title: "Technical Experts",
                icon: "🔧",
                members: "150+",
                description: "Engineers, IT specialists, and utility technicians",
                color: "from-orange-400 to-orange-600",
                connections: ["Infrastructure repair", "Communication systems", "Technical assessments", "Recovery planning"]
              },
              {
                title: "Community Members",
                icon: "🏘️",
                members: "5000+",
                description: "Local residents, students, and business owners",
                color: "from-purple-400 to-purple-600",
                connections: ["Local reporting", "Peer support", "Resource sharing", "Community resilience"]
              }
            ].map((network, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border hover:shadow-lg transition-all duration-300"
              >
                <div className={`bg-gradient-to-r ${network.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <span className="text-2xl">{network.icon}</span>
                </div>
                
                <div className="text-center mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{network.title}</h3>
                  <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                    {network.members} members
                  </span>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 text-center">{network.description}</p>
                
                <div className="space-y-2">
                  {network.connections.map((connection, connIndex) => (
                    <div key={connIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                      {connection}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Communication Channels */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Communication Channels</h2>
            <p className="text-xl text-gray-600">Multiple ways to stay connected with your community network</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: MessageCircle,
                title: "Group Chat",
                description: "Real-time messaging for quick coordination",
                features: ["Instant messaging", "Group channels", "File sharing", "Status updates"]
              },
              {
                icon: Radio,
                title: "Emergency Radio",
                description: "Dedicated radio frequencies for emergencies",
                features: ["Clear communication", "Wide coverage", "Battery backup", "Professional grade"]
              },
              {
                icon: Phone,
                title: "Emergency Hotline",
                description: "24/7 emergency communication line",
                features: ["Always available", "Trained operators", "Multi-language", "Crisis counseling"]
              },
              {
                icon: Network,
                title: "Digital Platform",
                description: "Integrated communication dashboard",
                features: ["All-in-one platform", "Real-time updates", "Resource tracking", "Coordination tools"]
              }
            ].map((channel, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl hover:shadow-lg transition-all duration-300"
              >
                <div className="bg-purple-500 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <channel.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">{channel.title}</h3>
                <p className="text-gray-600 text-sm mb-4 text-center">{channel.description}</p>
                <div className="space-y-2">
                  {channel.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-xs text-gray-600">
                      <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Map */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Community Response Network</h2>
            <p className="text-xl text-gray-600">Interactive map showing network coverage and response capabilities</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-6 rounded-2xl">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Network Coverage</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Urban Areas</span>
                    <div className="flex items-center">
                      <div className="bg-green-200 h-2 w-24 rounded-full mr-2">
                        <div className="bg-green-500 h-2 w-[95%] rounded-full"></div>
                      </div>
                      <span className="text-sm font-medium">95%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Suburban Areas</span>
                    <div className="flex items-center">
                      <div className="bg-blue-200 h-2 w-24 rounded-full mr-2">
                        <div className="bg-blue-500 h-2 w-[88%] rounded-full"></div>
                      </div>
                      <span className="text-sm font-medium">88%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Rural Areas</span>
                    <div className="flex items-center">
                      <div className="bg-orange-200 h-2 w-24 rounded-full mr-2">
                        <div className="bg-orange-500 h-2 w-[72%] rounded-full"></div>
                      </div>
                      <span className="text-sm font-medium">72%</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-6 rounded-2xl">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Response Times</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Emergency Response</span>
                    <span className="font-bold text-red-600">3-5 min</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Medical Assistance</span>
                    <span className="font-bold text-blue-600">5-8 min</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Community Support</span>
                    <span className="font-bold text-green-600">10-15 min</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-purple-500 to-indigo-500 p-8 rounded-2xl text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
              
              <h3 className="text-2xl font-bold mb-6 relative z-10">Network Statistics</h3>
              <div className="space-y-6 relative z-10">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span>Active Members</span>
                    <span className="font-bold">7,650</span>
                  </div>
                  <div className="bg-white/20 h-2 rounded-full">
                    <div className="bg-white h-2 rounded-full w-[85%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span>Response Rate</span>
                    <span className="font-bold">92%</span>
                  </div>
                  <div className="bg-white/20 h-2 rounded-full">
                    <div className="bg-white h-2 rounded-full w-[92%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span>Network Reliability</span>
                    <span className="font-bold">98%</span>
                  </div>
                  <div className="bg-white/20 h-2 rounded-full">
                    <div className="bg-white h-2 rounded-full w-[98%]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join Network */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Join the Network</h2>
            <p className="text-xl text-gray-600">Become part of your local emergency response community</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Sign Up",
                description: "Create your profile and specify your skills and availability",
                icon: Users,
                color: "bg-blue-500"
              },
              {
                title: "Get Trained",
                description: "Complete basic emergency response training and certifications", 
                icon: Phone,
                color: "bg-green-500"
              },
              {
                title: "Stay Connected",
                description: "Participate in drills, events, and emergency response activities",
                icon: Network,
                color: "bg-purple-500"
              }
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className={`${step.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <step.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-purple-500 to-indigo-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Community Network</h2>
          <p className="text-xl mb-8 opacity-90">
            Connect with local responders and help build a more resilient community
          </p>
          <Link
            href="/login"
            className="bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl inline-flex items-center"
          >
            Join Network Now
            <Users className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default CommunityNetworkPage;