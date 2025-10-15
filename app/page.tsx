"use client"

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Shield, Users, AlertTriangle, MapPin, BookOpen, Building, Zap, ChevronRight, Menu, X, Phone, Mail, ExternalLink, Camera, Newspaper, Clock, TrendingUp } from 'lucide-react';

const ResQHomepage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whyNeededData = [
    {
      icon: AlertTriangle,
      title: "Rising Disaster Frequency",
      description: "Climate change has increased the frequency and intensity of natural disasters by 40% in the last decade, making preparedness more critical than ever."
    },
    {
      icon: Users,
      title: "Community Coordination",
      description: "Effective disaster response requires seamless coordination between students, administrators, and disaster management bodies."
    },
    {
      icon: Zap,
      title: "Rapid Response Need",
      description: "The first 72 hours after a disaster are crucial. ResQ ensures communities are prepared to act swiftly and effectively."
    }
  ];

  const platformLevels = [
    {
      level: "Student Level",
      icon: BookOpen,
      color: "from-blue-400 to-blue-600",
      features: ["Interactive disaster preparedness courses", "Emergency procedure simulations", "Community drill participation", "Safety knowledge assessments"]
    },
    {
      level: "Admin Level",
      icon: Users,
      color: "from-indigo-400 to-indigo-600",
      features: ["Institutional emergency planning", "Resource allocation management", "Student progress monitoring", "Coordination with local authorities"]
    },
    {
      level: "Disaster Management Body",
      icon: Building,
      color: "from-blue-500 to-indigo-500",
      features: ["Real-time emergency coordination", "Multi-agency communication hub", "Resource deployment tracking", "Community-wide alert systems"]
    }
  ];

  const featuresData = [
    {
      icon: MapPin,
      title: "Real-time Location Tracking",
      description: "GPS-enabled emergency location services for rapid response coordination.",
      href: "/features/location-tracking"
    },
    {
      icon: AlertTriangle,
      title: "Emergency Alert System",
      description: "Instant notifications and alerts for various emergency scenarios.",
      href: "/features/emergency-alerts"
    },
    {
      icon: BookOpen,
      title: "Educational Resources",
      description: "Comprehensive disaster preparedness training and educational materials.",
      href: "/features/educational-resources"
    },
    {
      icon: Users,
      title: "Community Network",
      description: "Connect with local emergency responders and community members.",
      href: "/features/community-network"
    },
    {
      icon: Shield,
      title: "Risk Assessment Tools",
      description: "Advanced tools to assess and mitigate potential disaster risks.",
      href: "/features/risk-assessment"
    },
    {
      icon: Phone,
      title: "Emergency Contacts",
      description: "Quick access to emergency services and important contact information.",
      href: "/features/emergency-contacts"
    }
  ];

  const newsData = [
    {
      title: "Emergency Preparedness Workshop Scheduled",
      description: "Join our comprehensive disaster preparedness training session for schools and colleges across the region.",
      date: "2025-09-28",
      category: "Training",
      priority: "high",
      icon: BookOpen
    },
    {
      title: "Weather Alert: Heavy Rainfall Expected",
      description: "Meteorological department issues warning for heavy rainfall in coastal areas. Stay prepared and follow safety guidelines.",
      date: "2025-09-27",
      category: "Weather Alert",
      priority: "critical",
      icon: AlertTriangle
    },
    {
      title: "Fire Safety Equipment Inspection Drive",
      description: "Government initiates mandatory fire safety equipment inspection for all educational institutions.",
      date: "2025-09-26",
      category: "Safety Update",
      priority: "medium",
      icon: Shield
    },
    {
      title: "New Emergency Response Protocol",
      description: "Updated emergency response guidelines released for educational institutions nationwide.",
      date: "2025-09-25",
      category: "Policy Update",
      priority: "high",
      icon: Users
    },
    {
      title: "Community Disaster Drill Success",
      description: "Recent community-wide disaster response drill shows significant improvement in preparedness levels.",
      date: "2025-09-24",
      category: "Success Story",
      priority: "medium",
      icon: TrendingUp
    },
    {
      title: "Technology Integration in Disaster Management",
      description: "AI-powered early warning systems being deployed across major cities to enhance disaster preparedness.",
      date: "2025-09-23",
      category: "Technology",
      priority: "medium",
      icon: Zap
    }
  ];

  const priorityColors: Record<string, string> = {
    critical: 'border-red-500 bg-red-50',
    high: 'border-blue-500 bg-blue-50',
    medium: 'border-green-500 bg-green-50'
  };

  const categoryColors: Record<string, string> = {
    'Weather Alert': 'bg-red-100 text-red-800',
    'Training': 'bg-green-100 text-green-800',
    'Safety Update': 'bg-blue-100 text-blue-800',
    'Policy Update': 'bg-purple-100 text-purple-800',
    'Success Story': 'bg-emerald-100 text-emerald-800',
    'Technology': 'bg-indigo-100 text-indigo-800'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${
        scrollY > 50 ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-2 rounded-lg">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                ResQ
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-700 hover:text-blue-600 transition-colors">Features</a>
              <a href="#levels" className="text-gray-700 hover:text-blue-600 transition-colors">Platform Levels</a>
              <a href="#scope" className="text-gray-700 hover:text-blue-600 transition-colors">Future Scope</a>
              <Link href="/ai-images" className="text-gray-700 hover:text-blue-600 transition-colors flex items-center gap-1">
                <Camera className="h-4 w-4" />
                AI Images
              </Link>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</a>
              <Link
                href="/login"
                className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-6 py-2 rounded-full hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Login
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-blue-600"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden bg-white/95 backdrop-blur-sm rounded-lg mt-2 p-4 shadow-lg">
              <div className="flex flex-col space-y-4">
                <a href="#features" className="text-gray-700 hover:text-blue-600 transition-colors">Features</a>
                <a href="#levels" className="text-gray-700 hover:text-blue-600 transition-colors">Platform Levels</a>
                <a href="#scope" className="text-gray-700 hover:text-blue-600 transition-colors">Future Scope</a>
                <Link href="/ai-images" className="text-gray-700 hover:text-blue-600 transition-colors flex items-center gap-1">
                  <Camera className="h-4 w-4" />
                  AI Images
                </Link>
                <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</a>
                <Link
                  href="/login"
                  className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-6 py-2 rounded-full hover:from-blue-600 hover:to-indigo-600 transition-all duration-300"
                >
                  Login
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="mb-8 animate-bounce">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full shadow-2xl">
                <Shield className="h-10 w-10 text-white" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                ResQ
              </span>
              <br />
              <span className="text-gray-800">Disaster Preparedness</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Empowering communities with comprehensive disaster management solutions through 
              integrated education, real-time coordination, and emergency response systems.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/login"
                className="group bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center"
              >
                Get Started
                <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#features"
                className="text-blue-600 hover:text-blue-700 px-8 py-4 rounded-full text-lg font-semibold border-2 border-blue-500 hover:bg-blue-50 transition-all duration-300"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why It's Needed Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why ResQ is <span className="text-blue-600">Essential</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              In an era of increasing natural disasters and emergencies, preparedness isn't optional—it's vital for community survival and resilience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {whyNeededData.map((item, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-blue-100"
              >
                <div className="bg-gradient-to-r from-blue-500 to-indigo-500 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <item.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Levels Section */}
      <section id="levels" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Three-Tier <span className="text-blue-600">Platform</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              ResQ operates on three integrated levels, ensuring comprehensive disaster preparedness across all stakeholders.
            </p>
          </div>

          <div className="space-y-8">
            {platformLevels.map((tier, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className={`bg-gradient-to-r ${tier.color} p-6 text-white`}>
                  <div className="flex items-center">
                    <div className="bg-white/20 p-3 rounded-lg mr-4">
                      <tier.icon className="h-8 w-8" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{tier.level}</h3>
                      <p className="text-white/90">Specialized tools and resources</p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    {tier.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Powerful <span className="text-blue-600">Features</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive tools designed to enhance disaster preparedness, response, and recovery efforts.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuresData.map((feature, index) => (
              <Link
                key={index}
                href={feature.href}
                className="group bg-gray-50 p-8 rounded-2xl hover:bg-gradient-to-br hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg cursor-pointer"
              >
                <div className="bg-gradient-to-r from-blue-500 to-indigo-500 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Disaster News & Updates Section */}
      <section id="news" className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Latest <span className="text-blue-600">Disaster News</span> & Updates
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay informed with real-time disaster news, emergency updates, and safety alerts from around the world.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsData.map((news, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-l-4 ${priorityColors[news.priority]}`}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="bg-gradient-to-r from-blue-500 to-indigo-500 w-10 h-10 rounded-lg flex items-center justify-center">
                      <news.icon className="h-5 w-5 text-white" />
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[news.category]}`}>
                      {news.category}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2">
                    {news.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {news.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {new Date(news.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </div>
                    <button className="text-blue-600 hover:text-blue-700 font-medium">
                      Read More →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-8 py-3 rounded-full hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center mx-auto">
              <Newspaper className="w-5 h-5 mr-2" />
              View All News & Updates
            </button>
          </div>
        </div>
      </section>

      {/* Future Scope Section */}
      <section id="scope" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Future <span className="text-blue-600">Scope</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              ResQ is continuously evolving with cutting-edge technologies to create a safer, more prepared world.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-3">AI-Powered Predictions</h3>
                <p className="text-gray-600">Advanced machine learning algorithms for disaster prediction and risk assessment.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-3">IoT Integration</h3>
                <p className="text-gray-600">Connected sensors and devices for real-time environmental monitoring.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Global Expansion</h3>
                <p className="text-gray-600">Scaling the platform to serve communities worldwide with localized features.</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-indigo-500 p-8 rounded-2xl text-white">
              <h3 className="text-2xl font-bold mb-6">Vision 2030</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Integrate with national emergency response systems</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Implement blockchain for secure data sharing</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Develop VR training simulations</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Create autonomous emergency response drones</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Build a Safer Tomorrow?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of communities already using ResQ to enhance their disaster preparedness and response capabilities.
          </p>
          <Link
            href="/login"
            className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl inline-flex items-center"
          >
            Access ResQ Platform
            <ExternalLink className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-2 rounded-lg">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-bold">ResQ</span>
              </div>
              <p className="text-gray-400 mb-4">
                Empowering communities through comprehensive disaster preparedness solutions.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a href="#features" className="text-gray-400 hover:text-blue-500 transition-colors block">Features</a>
                <a href="#levels" className="text-gray-400 hover:text-blue-500 transition-colors block">Platform Levels</a>
                <a href="#scope" className="text-gray-400 hover:text-blue-500 transition-colors block">Future Scope</a>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
              <div className="space-y-2">
                <div className="flex items-center">
                  <Mail className="h-4 w-4 mr-2 text-blue-500" />
                  <span className="text-gray-400">contact@resq.platform</span>
                </div>
                <div className="flex items-center">
                  <Phone className="h-4 w-4 mr-2 text-blue-500" />
                  <span className="text-gray-400">+1 (555) 123-4567</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 ResQ Platform. All rights reserved. Building safer communities together.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ResQHomepage;
