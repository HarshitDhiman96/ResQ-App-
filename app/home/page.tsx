import React, { useState, useEffect } from 'react';
import { Shield, Users, AlertTriangle, MapPin, BookOpen, Building, Zap, ChevronRight, Menu, X, Phone, Mail, ExternalLink, Camera, Newspaper, Clock, TrendingUp } from 'lucide-react';

const ResQHomepage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLoginRedirect = () => {
    window.location.href = '/';
  };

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
    critical: 'border-l-4 border-red-500 bg-red-50/30',
    high: 'border-l-4 border-orange-500 bg-orange-50/30',
    medium: 'border-l-4 border-blue-500 bg-blue-50/30'
  };

  const categoryColors: Record<string, string> = {
    'Weather Alert': 'bg-red-100 text-red-700 border border-red-200',
    'Training': 'bg-green-100 text-green-700 border border-green-200',
    'Safety Update': 'bg-blue-100 text-blue-700 border border-blue-200',
    'Policy Update': 'bg-purple-100 text-purple-700 border border-purple-200',
    'Success Story': 'bg-emerald-100 text-emerald-700 border border-emerald-200',
    'Technology': 'bg-orange-100 text-orange-700 border border-orange-200'
  };

  return (
    <div className="min-h-screen bg-gray-50 font-['Inter',sans-serif]">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${
        scrollY > 50 ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-lg shadow-lg">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <span className="text-2xl font-bold text-slate-900">
                ResQ
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-slate-600 hover:text-orange-600 transition-colors font-medium">Features</a>
              <a href="#levels" className="text-slate-600 hover:text-orange-600 transition-colors font-medium">Platform Levels</a>
              <a href="#scope" className="text-slate-600 hover:text-orange-600 transition-colors font-medium">Future Scope</a>
              <a href="#news" className="text-slate-600 hover:text-orange-600 transition-colors font-medium">Disaster News</a>
              <a href="#contact" className="text-slate-600 hover:text-orange-600 transition-colors font-medium">Contact</a>
              <button
                onClick={handleLoginRedirect}
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2.5 rounded-full hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold"
              >
                Login
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-600 hover:text-orange-600"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden bg-white/95 backdrop-blur-sm rounded-xl mt-2 p-4 shadow-lg border border-gray-100">
              <div className="flex flex-col space-y-4">
                <a href="#features" className="text-slate-600 hover:text-orange-600 transition-colors font-medium">Features</a>
                <a href="#levels" className="text-slate-600 hover:text-orange-600 transition-colors font-medium">Platform Levels</a>
                <a href="#scope" className="text-slate-600 hover:text-orange-600 transition-colors font-medium">Future Scope</a>
                <a href="#news" className="text-slate-600 hover:text-orange-600 transition-colors font-medium">Disaster News</a>
                <a href="#contact" className="text-slate-600 hover:text-orange-600 transition-colors font-medium">Contact</a>
                <button
                  onClick={handleLoginRedirect}
                  className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2.5 rounded-full hover:from-orange-600 hover:to-red-600 transition-all duration-300 font-semibold"
                >
                  Login
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="mb-8 animate-bounce">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-orange-500 to-red-500 rounded-full shadow-2xl">
                <Shield className="h-10 w-10 text-white" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                ResQ
              </span>
              <br />
              <span className="text-slate-900">Disaster Preparedness</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Empowering communities with comprehensive disaster management solutions through 
              integrated education, real-time coordination, and emergency response systems.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={handleLoginRedirect}
                className="group bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center"
              >
                Get Started
                <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="#features"
                className="text-orange-600 hover:text-orange-700 px-8 py-4 rounded-full text-lg font-semibold border-2 border-orange-500 hover:bg-orange-50 transition-all duration-300"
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
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Why ResQ is <span className="text-orange-600">Essential</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              In an era of increasing natural disasters and emergencies, preparedness isn't optional—it's vital for community survival and resilience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {{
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
            }].map((item, index) => (
              <div
                key={index}
                className="group bg-white p-8 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 shadow-lg"
              >
                <div className="bg-gradient-to-r from-orange-500 to-red-500 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <item.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Levels Section */}
      <section id="levels" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Three-Tier <span className="text-orange-600">Platform</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              ResQ operates on three integrated levels, ensuring comprehensive disaster preparedness across all stakeholders.
            </p>
          </div>

          <div className="space-y-8">
            {{
              level: "Student Level",
              icon: BookOpen,
              color: "from-orange-400 to-orange-600",
              features: ["Interactive disaster preparedness courses", "Emergency procedure simulations", "Community drill participation", "Safety knowledge assessments"]
            },
            {
              level: "Admin Level",
              icon: Users,
              color: "from-red-400 to-red-600",
              features: ["Institutional emergency planning", "Resource allocation management", "Student progress monitoring", "Coordination with local authorities"]
            },
            {
              level: "Disaster Management Body",
              icon: Building,
              color: "from-orange-500 to-red-500",
              features: ["Real-time emergency coordination", "Multi-agency communication hub", "Resource deployment tracking", "Community-wide alert systems"]
            }].map((tier, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100"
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
                        <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                        <span className="text-slate-700">{feature}</span>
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
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Powerful <span className="text-orange-600">Features</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Comprehensive tools designed to enhance disaster preparedness, response, and recovery efforts.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {{
              icon: MapPin,
              title: "Real-time Location Tracking",
              description: "GPS-enabled emergency location services for rapid response coordination."
            },
            {
              icon: AlertTriangle,
              title: "Emergency Alert System",
              description: "Instant notifications and alerts for various emergency scenarios."
            },
            {
              icon: BookOpen,
              title: "Educational Resources",
              description: "Comprehensive disaster preparedness training and educational materials."
            },
            {
              icon: Users,
              title: "Community Network",
              description: "Connect with local emergency responders and community members."
            },
            {
              icon: Shield,
              title: "Risk Assessment Tools",
              description: "Advanced tools to assess and mitigate potential disaster risks."
            },
            {
              icon: Phone,
              title: "Emergency Contacts",
              description: "Quick access to emergency services and important contact information."
            }].map((feature, index) => (
              <div
                key={index}
                className="group bg-white p-8 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 shadow-lg"
              >
                <div className="bg-gradient-to-r from-orange-500 to-red-500 w-12 h-12 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disaster News & Updates Section */}
      <section id="news" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Latest <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Disaster News</span> & Updates
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Stay informed with real-time disaster news, emergency updates, and safety alerts from around the world.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsData.map((news, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${priorityColors[news.priority]}`}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="bg-gradient-to-r from-orange-500 to-red-500 w-12 h-12 rounded-lg flex items-center justify-center shadow-lg">
                      <news.icon className="h-6 w-6 text-white" />
                    </div>
                    <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${categoryColors[news.category]}`}>
                      {news.category}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-slate-900 mb-3 line-clamp-2">
                    {news.title}
                  </h3>
                  
                  <p className="text-slate-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                    {news.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <div className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {new Date(news.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </div>
                    <button className="text-orange-600 hover:text-orange-700 font-semibold transition-colors">
                      Read More →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-3 rounded-full hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center mx-auto font-semibold">
              <Newspaper className="w-5 h-5 mr-2" />
              View All News & Updates
            </button>
          </div>
        </div>
      </section>

      {/* Future Scope Section */}
      <section id="scope" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Future <span className="text-orange-600">Scope</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              ResQ is continuously evolving with cutting-edge technologies to create a safer, more prepared world.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
                <h3 className="text-xl font-bold text-slate-900 mb-3">AI-Powered Predictions</h3>
                <p className="text-slate-600">Advanced machine learning algorithms for disaster prediction and risk assessment.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
                <h3 className="text-xl font-bold text-slate-900 mb-3">IoT Integration</h3>
                <p className="text-slate-600">Connected sensors and devices for real-time environmental monitoring.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
                <h3 className="text-xl font-bold text-slate-900 mb-3">Global Expansion</h3>
                <p className="text-slate-600">Scaling the platform to serve communities worldwide with localized features.</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-red-500 p-8 rounded-2xl text-white shadow-xl">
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
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Build a Safer Tomorrow?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of communities already using ResQ to enhance their disaster preparedness and response capabilities.
          </p>
          <button
            onClick={handleLoginRedirect}
            className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center mx-auto"
          >
            Access ResQ Platform
            <ExternalLink className="ml-2 h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-lg shadow-lg">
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
                <a href="#features" className="text-gray-400 hover:text-orange-500 transition-colors block">Features</a>
                <a href="#levels" className="text-gray-400 hover:text-orange-500 transition-colors block">Platform Levels</a>
                <a href="#scope" className="text-gray-400 hover:text-orange-500 transition-colors block">Future Scope</a>
                <a href="#news" className="text-gray-400 hover:text-orange-500 transition-colors block">Disaster News</a>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
              <div className="space-y-2">
                <div className="flex items-center">
                  <Mail className="h-4 w-4 mr-2 text-orange-500" />
                  <span className="text-gray-400">contact@resq.platform</span>
                </div>
                <div className="flex items-center">
                  <Phone className="h-4 w-4 mr-2 text-orange-500" />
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
