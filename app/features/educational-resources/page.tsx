"use client"

import React from 'react';
import { BookOpen, GraduationCap, Video, FileText, ArrowLeft, Award, Clock, Users } from 'lucide-react';
import Link from 'next/link';

const EducationalResourcesPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center text-green-600 hover:text-green-700">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Home
            </Link>
            <div className="flex items-center space-x-2">
              <BookOpen className="h-8 w-8 text-green-600" />
              <h1 className="text-2xl font-bold text-gray-900">Educational Resources</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
            <BookOpen className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Educational Resources
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Comprehensive disaster preparedness training and educational materials to build a safer, more prepared community.
          </p>
        </div>
      </section>

      {/* Learning Modules */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Learning Modules</h2>
            <p className="text-xl text-gray-600">Interactive courses designed for different skill levels</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Disaster Fundamentals",
                level: "Beginner",
                duration: "2 hours",
                modules: 6,
                description: "Basic understanding of different disaster types and preparedness",
                color: "from-blue-400 to-blue-600",
                icon: "🌍"
              },
              {
                title: "Emergency Response",
                level: "Intermediate", 
                duration: "3 hours",
                modules: 8,
                description: "Learn proper emergency response procedures and first aid",
                color: "from-orange-400 to-orange-600",
                icon: "🚑"
              },
              {
                title: "Leadership in Crisis",
                level: "Advanced",
                duration: "4 hours", 
                modules: 10,
                description: "Advanced crisis management and community leadership skills",
                color: "from-purple-400 to-purple-600",
                icon: "👥"
              },
              {
                title: "Fire Safety Training",
                level: "All Levels",
                duration: "1.5 hours",
                modules: 4,
                description: "Comprehensive fire prevention and evacuation procedures",
                color: "from-red-400 to-red-600",
                icon: "🔥"
              },
              {
                title: "Natural Disasters",
                level: "Intermediate",
                duration: "3.5 hours",
                modules: 9,
                description: "Specific preparation for earthquakes, floods, and storms",
                color: "from-green-400 to-green-600", 
                icon: "🌪️"
              },
              {
                title: "Mental Health Support",
                level: "All Levels",
                duration: "2.5 hours",
                modules: 7,
                description: "Psychological first aid and trauma management",
                color: "from-pink-400 to-pink-600",
                icon: "💙"
              }
            ].map((course, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border"
              >
                <div className={`bg-gradient-to-r ${course.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <span className="text-2xl">{course.icon}</span>
                </div>
                
                <div className="text-center mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    {course.level}
                  </span>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 text-center">{course.description}</p>
                
                <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {course.duration}
                  </div>
                  <div className="flex items-center">
                    <FileText className="h-4 w-4 mr-1" />
                    {course.modules} modules
                  </div>
                </div>
                
                <button className="w-full bg-green-500 text-white py-3 rounded-lg font-medium hover:bg-green-600 transition-colors">
                  Start Learning
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resource Types */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Resource Types</h2>
            <p className="text-xl text-gray-600">Multiple formats to suit different learning preferences</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: Video,
                title: "Video Tutorials",
                description: "Interactive video content with real-world scenarios",
                count: "150+ videos"
              },
              {
                icon: FileText,
                title: "Documentation", 
                description: "Comprehensive guides and emergency procedures",
                count: "200+ guides"
              },
              {
                icon: GraduationCap,
                title: "Simulations",
                description: "Virtual reality training scenarios",
                count: "50+ simulations"
              },
              {
                icon: Award,
                title: "Certifications",
                description: "Professional disaster preparedness certificates",
                count: "25+ certificates"
              }
            ].map((resource, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl text-center hover:shadow-lg transition-all duration-300"
              >
                <div className="bg-green-500 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <resource.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{resource.title}</h3>
                <p className="text-gray-600 text-sm mb-3">{resource.description}</p>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                  {resource.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Learning Journey</h2>
            <p className="text-xl text-gray-600">Structured path from beginner to expert</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {[
                {
                  level: "1",
                  title: "Foundation Level",
                  description: "Learn basic disaster concepts and personal preparedness",
                  duration: "4-6 hours",
                  skills: ["Basic first aid", "Emergency kits", "Risk awareness", "Communication basics"]
                },
                {
                  level: "2", 
                  title: "Intermediate Level",
                  description: "Develop response skills and community coordination abilities",
                  duration: "8-12 hours",
                  skills: ["Advanced first aid", "Evacuation procedures", "Team coordination", "Resource management"]
                },
                {
                  level: "3",
                  title: "Advanced Level",
                  description: "Master crisis leadership and emergency management",
                  duration: "15-20 hours",
                  skills: ["Crisis leadership", "Strategic planning", "Multi-agency coordination", "Recovery planning"]
                },
                {
                  level: "4",
                  title: "Expert Level",
                  description: "Specialized training for disaster management professionals",
                  duration: "25+ hours",
                  skills: ["Policy development", "Training delivery", "System design", "Research methods"]
                }
              ].map((path, index) => (
                <div key={index} className="flex items-start">
                  <div className="bg-green-500 w-12 h-12 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                    <span className="text-white font-bold">{path.level}</span>
                  </div>
                  <div className="flex-1 bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-2xl">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-gray-900">{path.title}</h3>
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                        {path.duration}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{path.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {path.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="bg-white text-gray-700 px-3 py-1 rounded-full text-sm border"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Learning Impact</h2>
              <p className="text-xl text-gray-600 mb-8">
                Our educational programs have trained thousands of individuals and communities worldwide.
              </p>
              <div className="space-y-6">
                <div className="flex items-center">
                  <Users className="h-6 w-6 text-green-500 mr-3" />
                  <span className="text-lg text-gray-700">50,000+ learners trained</span>
                </div>
                <div className="flex items-center">
                  <Award className="h-6 w-6 text-green-500 mr-3" />
                  <span className="text-lg text-gray-700">15,000+ certificates issued</span>
                </div>
                <div className="flex items-center">
                  <BookOpen className="h-6 w-6 text-green-500 mr-3" />
                  <span className="text-lg text-gray-700">95% completion rate</span>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-8 rounded-2xl text-white">
              <h3 className="text-2xl font-bold mb-6">Learning Stats</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span>Course Completion</span>
                    <span className="font-bold">95%</span>
                  </div>
                  <div className="bg-white/20 h-3 rounded-full">
                    <div className="bg-white h-3 rounded-full w-[95%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span>Knowledge Retention</span>
                    <span className="font-bold">89%</span>
                  </div>
                  <div className="bg-white/20 h-3 rounded-full">
                    <div className="bg-white h-3 rounded-full w-[89%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span>Practical Application</span>
                    <span className="font-bold">92%</span>
                  </div>
                  <div className="bg-white/20 h-3 rounded-full">
                    <div className="bg-white h-3 rounded-full w-[92%]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-green-500 to-emerald-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Start Learning Today</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of learners building disaster preparedness skills
          </p>
          <Link
            href="/login"
            className="bg-white text-green-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl inline-flex items-center"
          >
            Access Learning Resources
            <BookOpen className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default EducationalResourcesPage;