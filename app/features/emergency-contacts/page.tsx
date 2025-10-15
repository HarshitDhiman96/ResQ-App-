"use client"

import React from 'react';
import { Phone, Headphones, Heart, Shield, ArrowLeft, Clock, MapPin, Users } from 'lucide-react';
import Link from 'next/link';

const EmergencyContactsPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center text-rose-600 hover:text-rose-700">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Home
            </Link>
            <div className="flex items-center space-x-2">
              <Phone className="h-8 w-8 text-rose-600" />
              <h1 className="text-2xl font-bold text-gray-900">Emergency Contacts</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-rose-500 to-pink-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
            <Phone className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Emergency Contacts
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Quick access to emergency services and important contact information for rapid response during crisis situations.
          </p>
        </div>
      </section>

      {/* Critical Emergency Numbers */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Critical Emergency Numbers</h2>
            <p className="text-xl text-gray-600">Primary contacts for immediate emergency response</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                service: "Emergency Services",
                number: "911",
                icon: "🚨",
                description: "Police, Fire, Medical emergencies",
                availability: "24/7",
                color: "from-red-500 to-red-600",
                bgColor: "bg-red-50",
                borderColor: "border-red-200"
              },
              {
                service: "Police Department",
                number: "911",
                icon: "👮",
                description: "Law enforcement and security",
                availability: "24/7",
                color: "from-blue-500 to-blue-600",
                bgColor: "bg-blue-50",
                borderColor: "border-blue-200"
              },
              {
                service: "Fire Department",
                number: "911",
                icon: "🚒",
                description: "Fire emergencies and rescue",
                availability: "24/7",
                color: "from-orange-500 to-orange-600",
                bgColor: "bg-orange-50",
                borderColor: "border-orange-200"
              },
              {
                service: "Medical Emergency",
                number: "911",
                icon: "🚑",
                description: "Ambulance and medical help",
                availability: "24/7",
                color: "from-green-500 to-green-600",
                bgColor: "bg-green-50",
                borderColor: "border-green-200"
              }
            ].map((emergency, index) => (
              <div
                key={index}
                className={`${emergency.bgColor} ${emergency.borderColor} border-2 p-6 rounded-2xl hover:shadow-lg transition-all duration-300`}
              >
                <div className={`bg-gradient-to-r ${emergency.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <span className="text-2xl">{emergency.icon}</span>
                </div>
                
                <div className="text-center">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{emergency.service}</h3>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{emergency.number}</div>
                  <p className="text-gray-600 text-sm mb-3">{emergency.description}</p>
                  
                  <div className="flex items-center justify-center text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-1" />
                    {emergency.availability}
                  </div>
                  
                  <button className="mt-4 w-full bg-white text-gray-700 py-2 px-4 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors font-medium">
                    Call Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialized Emergency Services */}
      <section className="py-16 bg-gradient-to-br from-rose-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Specialized Emergency Services</h2>
            <p className="text-xl text-gray-600">Additional emergency contacts for specific situations</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                category: "Crisis Hotlines",
                contacts: [
                  { name: "Suicide Prevention", number: "988", available: "24/7" },
                  { name: "Crisis Text Line", number: "Text HOME to 741741", available: "24/7" },
                  { name: "Domestic Violence", number: "1-800-799-7233", available: "24/7" },
                  { name: "Child Abuse Hotline", number: "1-800-4-A-CHILD", available: "24/7" }
                ],
                icon: Heart,
                color: "from-purple-400 to-purple-600"
              },
              {
                category: "Poison & Health",
                contacts: [
                  { name: "Poison Control", number: "1-800-222-1222", available: "24/7" },
                  { name: "CDC Health Info", number: "1-800-CDC-INFO", available: "24/7" },
                  { name: "Mental Health Crisis", number: "1-800-950-NAMI", available: "24/7" },
                  { name: "Substance Abuse", number: "1-800-662-4357", available: "24/7" }
                ],
                icon: Shield,
                color: "from-teal-400 to-teal-600"
              },
              {
                category: "Disaster Services",
                contacts: [
                  { name: "Red Cross Emergency", number: "1-800-733-2767", available: "24/7" },
                  { name: "FEMA Disaster", number: "1-800-621-3362", available: "24/7" },
                  { name: "Salvation Army", number: "1-800-725-2769", available: "24/7" },
                  { name: "Local Emergency Mgmt", number: "311", available: "24/7" }
                ],
                icon: Users,
                color: "from-indigo-400 to-indigo-600"
              }
            ].map((category, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg">
                <div className={`bg-gradient-to-r ${category.color} w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4`}>
                  <category.icon className="h-6 w-6 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">{category.category}</h3>
                
                <div className="space-y-3">
                  {category.contacts.map((contact, contactIndex) => (
                    <div key={contactIndex} className="bg-gray-50 p-3 rounded-lg">
                      <div className="flex justify-between items-start mb-1">
                        <div className="font-medium text-gray-900 text-sm">{contact.name}</div>
                        <div className="text-xs text-gray-500">{contact.available}</div>
                      </div>
                      <div className="font-bold text-gray-900">{contact.number}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Contacts */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Local Emergency Contacts</h2>
            <p className="text-xl text-gray-600">Community-specific emergency contacts and services</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Hospital Emergency",
                contacts: [
                  "City General Hospital: (555) 123-4567",
                  "Memorial Medical: (555) 234-5678", 
                  "Community Health: (555) 345-6789"
                ],
                icon: "🏥"
              },
              {
                title: "Utilities Emergency",
                contacts: [
                  "Electric Company: (555) 111-2222",
                  "Gas Emergency: (555) 222-3333",
                  "Water Emergency: (555) 333-4444"
                ],
                icon: "⚡"
              },
              {
                title: "School Emergency",
                contacts: [
                  "School District: (555) 444-5555",
                  "University Security: (555) 555-6666",
                  "Student Crisis Line: (555) 666-7777"
                ],
                icon: "🏫"
              },
              {
                title: "Transportation",
                contacts: [
                  "Airport Emergency: (555) 777-8888",
                  "Train Emergency: (555) 888-9999",
                  "Highway Patrol: (555) 999-0000"
                ],
                icon: "🚗"
              }
            ].map((section, index) => (
              <div key={index} className="bg-gradient-to-br from-rose-50 to-pink-50 p-6 rounded-2xl border">
                <div className="text-center mb-4">
                  <div className="text-3xl mb-2">{section.icon}</div>
                  <h3 className="text-lg font-bold text-gray-900">{section.title}</h3>
                </div>
                
                <div className="space-y-2">
                  {section.contacts.map((contact, contactIndex) => (
                    <div key={contactIndex} className="text-sm text-gray-600 bg-white p-2 rounded">
                      {contact}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Access Features */}
      <section className="py-16 bg-gradient-to-br from-rose-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Quick Access Features</h2>
            <p className="text-xl text-gray-600">Enhanced features for emergency situations</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                feature: "One-Touch Calling",
                description: "Single tap to call emergency services instantly",
                icon: Phone,
                benefits: ["No dialing required", "Works offline", "GPS location shared", "Call history saved"]
              },
              {
                feature: "Location Sharing",
                description: "Automatic GPS location sharing with emergency contacts",
                icon: MapPin,
                benefits: ["Real-time location", "Address details", "Landmark information", "Multiple contacts"]
              },
              {
                feature: "Medical Information",
                description: "Quick access to critical medical information",
                icon: Heart,
                benefits: ["Medical conditions", "Allergies list", "Emergency medications", "ICE contacts"]
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg text-center">
                <div className="bg-rose-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.feature}</h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                
                <div className="space-y-2 text-left">
                  {feature.benefits.map((benefit, benefitIndex) => (
                    <div key={benefitIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-rose-500 rounded-full mr-3"></div>
                      {benefit}
                    </div>
                  ))}
                </div>
                
                <button className="mt-4 w-full bg-rose-500 text-white py-2 px-4 rounded-lg hover:bg-rose-600 transition-colors font-medium">
                  Enable Feature
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Response Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Emergency Response Performance</h2>
              <p className="text-xl text-gray-600 mb-8">
                Our emergency contact system ensures rapid response and reliable communication during crisis situations.
              </p>
              <div className="space-y-6">
                <div className="flex items-center">
                  <Clock className="h-6 w-6 text-rose-500 mr-3" />
                  <div>
                    <div className="font-bold text-gray-900">Average Response Time</div>
                    <div className="text-gray-600">2.5 minutes</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="h-6 w-6 text-rose-500 mr-3" />
                  <div>
                    <div className="font-bold text-gray-900">Call Success Rate</div>
                    <div className="text-gray-600">99.8%</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-6 w-6 text-rose-500 mr-3" />
                  <div>
                    <div className="font-bold text-gray-900">Location Accuracy</div>
                    <div className="text-gray-600">95% within 10 meters</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-rose-500 to-pink-500 p-8 rounded-2xl text-white">
              <h3 className="text-2xl font-bold mb-6">Contact Statistics</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span>Emergency Calls</span>
                    <span className="font-bold">2,450/month</span>
                  </div>
                  <div className="bg-white/20 h-2 rounded-full">
                    <div className="bg-white h-2 rounded-full w-[85%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span>Response Success</span>
                    <span className="font-bold">98.5%</span>
                  </div>
                  <div className="bg-white/20 h-2 rounded-full">
                    <div className="bg-white h-2 rounded-full w-[98%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span>User Satisfaction</span>
                    <span className="font-bold">96%</span>
                  </div>
                  <div className="bg-white/20 h-2 rounded-full">
                    <div className="bg-white h-2 rounded-full w-[96%]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-rose-500 to-pink-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Set Up Emergency Contacts</h2>
          <p className="text-xl mb-8 opacity-90">
            Configure your emergency contacts and enable quick access features for rapid response
          </p>
          <Link
            href="/login"
            className="bg-white text-rose-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl inline-flex items-center"
          >
            Setup Emergency Contacts
            <Phone className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default EmergencyContactsPage;