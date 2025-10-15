"use client"

import React from 'react';
import { MapPin, Navigation, Satellite, Shield, Users, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const LocationTrackingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center text-blue-600 hover:text-blue-700">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Home
            </Link>
            <div className="flex items-center space-x-2">
              <MapPin className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">Location Tracking</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-blue-500 to-indigo-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
            <MapPin className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Real-time Location Tracking
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            GPS-enabled emergency location services for rapid response coordination and enhanced safety management.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Navigation,
                title: "GPS Precision",
                description: "Accurate location tracking within 3-meter precision for emergency situations"
              },
              {
                icon: Satellite,
                title: "Satellite Integration",
                description: "Multiple satellite networks ensure continuous location availability"
              },
              {
                icon: Shield,
                title: "Secure Tracking",
                description: "End-to-end encrypted location data with privacy protection"
              },
              {
                icon: Users,
                title: "Multi-User Support",
                description: "Track multiple users simultaneously during emergency evacuations"
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl hover:shadow-lg transition-all duration-300"
              >
                <div className="bg-blue-500 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How Location Tracking Works</h2>
            <p className="text-xl text-gray-600">Simple steps to enable emergency location services</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Enable GPS",
                description: "Allow location access in your device settings for accurate tracking"
              },
              {
                step: "2", 
                title: "Emergency Activation",
                description: "Location tracking activates automatically during emergency alerts"
              },
              {
                step: "3",
                title: "Response Coordination",
                description: "Emergency responders receive real-time location data for rapid assistance"
              }
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-white">{step.step}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Benefits of Location Tracking</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-green-500 w-3 h-3 rounded-full mr-4 mt-2"></div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Faster Emergency Response</h3>
                  <p className="text-gray-600">Reduce response time by up to 60% with precise location data</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-green-500 w-3 h-3 rounded-full mr-4 mt-2"></div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Enhanced Safety</h3>
                  <p className="text-gray-600">Real-time monitoring ensures continuous safety oversight</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-green-500 w-3 h-3 rounded-full mr-4 mt-2"></div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Resource Optimization</h3>
                  <p className="text-gray-600">Deploy emergency resources efficiently based on location data</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-8 rounded-2xl text-white">
              <h3 className="text-2xl font-bold mb-6">Emergency Statistics</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span>Response Time Improvement</span>
                    <span className="font-bold">60%</span>
                  </div>
                  <div className="bg-white/20 h-2 rounded-full">
                    <div className="bg-white h-2 rounded-full w-3/5"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span>Location Accuracy</span>
                    <span className="font-bold">95%</span>
                  </div>
                  <div className="bg-white/20 h-2 rounded-full">
                    <div className="bg-white h-2 rounded-full w-[95%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span>User Satisfaction</span>
                    <span className="font-bold">92%</span>
                  </div>
                  <div className="bg-white/20 h-2 rounded-full">
                    <div className="bg-white h-2 rounded-full w-[92%]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Enable Location Tracking Today</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of users who trust our location tracking system for emergency safety
          </p>
          <Link
            href="/login"
            className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl inline-flex items-center"
          >
            Get Started Now
            <MapPin className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LocationTrackingPage;