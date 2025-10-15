"use client"

import React from 'react';
import { AlertTriangle, Bell, Radio, Smartphone, ArrowLeft, Users, Clock } from 'lucide-react';
import Link from 'next/link';

const EmergencyAlertsPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center text-red-600 hover:text-red-700">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Home
            </Link>
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-8 w-8 text-red-600" />
              <h1 className="text-2xl font-bold text-gray-900">Emergency Alerts</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-red-500 to-orange-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse">
            <AlertTriangle className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Emergency Alert System
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Instant notifications and alerts for various emergency scenarios to keep communities safe and informed.
          </p>
        </div>
      </section>

      {/* Alert Types */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Types of Emergency Alerts</h2>
            <p className="text-xl text-gray-600">Comprehensive coverage for all emergency scenarios</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                type: "Natural Disasters",
                icon: "🌪️",
                alerts: ["Earthquakes", "Floods", "Hurricanes", "Tornadoes", "Wildfires"],
                color: "from-orange-400 to-red-500"
              },
              {
                type: "Security Threats",
                icon: "🚨",
                alerts: ["Campus Lockdown", "Intruder Alert", "Bomb Threat", "Suspicious Activity"],
                color: "from-red-400 to-pink-500"
              },
              {
                type: "Medical Emergency",
                icon: "🏥",
                alerts: ["Medical Emergency", "Chemical Spill", "Air Quality Alert", "Health Hazards"],
                color: "from-blue-400 to-indigo-500"
              },
              {
                type: "Fire Emergency",
                icon: "🔥",
                alerts: ["Fire Alarm", "Evacuation", "Smoke Detection", "Gas Leak"],
                color: "from-yellow-400 to-orange-500"
              },
              {
                type: "Weather Alerts",
                icon: "⛈️",
                alerts: ["Severe Weather", "Lightning", "Heavy Rain", "Snow Storm"],
                color: "from-gray-400 to-blue-500"
              },
              {
                type: "Infrastructure",
                icon: "⚡",
                alerts: ["Power Outage", "Water Shortage", "Communication Down", "Transport Disruption"],
                color: "from-purple-400 to-pink-500"
              }
            ].map((category, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border hover:shadow-lg transition-all duration-300"
              >
                <div className={`bg-gradient-to-r ${category.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <span className="text-2xl">{category.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">{category.type}</h3>
                <ul className="space-y-2">
                  {category.alerts.map((alert, alertIndex) => (
                    <li key={alertIndex} className="flex items-center text-gray-600">
                      <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                      {alert}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How Alerts Work */}
      <section className="py-16 bg-gradient-to-br from-red-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How Emergency Alerts Work</h2>
            <p className="text-xl text-gray-600">Multi-channel alert system for maximum reach</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                icon: AlertTriangle,
                title: "Threat Detection",
                description: "AI-powered monitoring systems detect potential emergencies"
              },
              {
                step: "2",
                icon: Bell,
                title: "Alert Generation",
                description: "Automated system generates appropriate emergency alerts"
              },
              {
                step: "3",
                icon: Radio,
                title: "Multi-Channel Broadcast",
                description: "Alerts sent via SMS, push notifications, and PA systems"
              },
              {
                step: "4",
                icon: Users,
                title: "Community Response",
                description: "Users receive alerts and follow emergency procedures"
              }
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-white">{step.step}</span>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <step.icon className="h-8 w-8 text-red-500 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alert Channels */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Alert Delivery Channels</h2>
            <p className="text-xl text-gray-600">Multiple ways to ensure you never miss an alert</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Smartphone,
                title: "Push Notifications",
                description: "Instant mobile alerts with sound and vibration"
              },
              {
                icon: Bell,
                title: "SMS Messages",
                description: "Text message alerts for maximum compatibility"
              },
              {
                icon: Radio,
                title: "PA System",
                description: "Campus-wide public address announcements"
              },
              {
                icon: Users,
                title: "Digital Displays",
                description: "Electronic boards and digital signage alerts"
              }
            ].map((channel, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-red-50 to-orange-50 p-6 rounded-2xl text-center hover:shadow-lg transition-all duration-300"
              >
                <div className="bg-red-500 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <channel.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{channel.title}</h3>
                <p className="text-gray-600 text-sm">{channel.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Response Time Stats */}
      <section className="py-16 bg-gradient-to-br from-red-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Lightning-Fast Alert System</h2>
              <p className="text-xl text-gray-600 mb-8">
                Our emergency alert system delivers critical information in seconds, not minutes.
              </p>
              <div className="space-y-6">
                <div className="flex items-center">
                  <Clock className="h-6 w-6 text-red-500 mr-3" />
                  <span className="text-lg text-gray-700">Average delivery time: 3 seconds</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-6 w-6 text-red-500 mr-3" />
                  <span className="text-lg text-gray-700">99.9% delivery success rate</span>
                </div>
                <div className="flex items-center">
                  <AlertTriangle className="h-6 w-6 text-red-500 mr-3" />
                  <span className="text-lg text-gray-700">24/7 monitoring and alerts</span>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-red-500 to-orange-500 p-8 rounded-2xl text-white">
              <h3 className="text-2xl font-bold mb-6">Alert Performance</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span>Alert Speed</span>
                    <span className="font-bold">3 sec</span>
                  </div>
                  <div className="bg-white/20 h-3 rounded-full">
                    <div className="bg-white h-3 rounded-full w-[95%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span>Delivery Success</span>
                    <span className="font-bold">99.9%</span>
                  </div>
                  <div className="bg-white/20 h-3 rounded-full">
                    <div className="bg-white h-3 rounded-full w-[99%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span>User Response</span>
                    <span className="font-bold">15 sec</span>
                  </div>
                  <div className="bg-white/20 h-3 rounded-full">
                    <div className="bg-white h-3 rounded-full w-[85%]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-red-500 to-orange-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Alert, Stay Safe</h2>
          <p className="text-xl mb-8 opacity-90">
            Enable emergency alerts and be the first to know about potential threats
          </p>
          <Link
            href="/login"
            className="bg-white text-red-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl inline-flex items-center"
          >
            Enable Alerts Now
            <AlertTriangle className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default EmergencyAlertsPage;