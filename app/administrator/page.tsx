"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import { Shield, Users, AlertTriangle, Settings, BarChart3, FileText, Camera, Menu, X, Bell, Search, Brain } from 'lucide-react';

const AdministratorDashboard = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <nav className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-lg shadow-lg">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <span className="text-2xl font-bold text-slate-900">ResQ Admin</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/dashboard" className="text-slate-600 hover:text-orange-600 transition-colors font-medium">
                Dashboard
              </Link>
              <Link href="/users" className="text-slate-600 hover:text-orange-600 transition-colors font-medium">
                Users
              </Link>
              <Link href="/alerts" className="text-slate-600 hover:text-orange-600 transition-colors font-medium">
                Alerts
              </Link>
              
              {/* Image AI Feature */}
              <Link 
                href="/image ai" 
                className="text-slate-600 hover:text-orange-600 transition-colors font-medium flex items-center gap-1 bg-gradient-to-r from-orange-50 to-red-50 px-3 py-1.5 rounded-lg border border-orange-200"
              >
                <Brain className="h-4 w-4 text-orange-600" />
                Image AI Analyzer
              </Link>
              
              <Link href="/reports" className="text-slate-600 hover:text-orange-600 transition-colors font-medium">
                Reports
              </Link>
              <Link href="/settings" className="text-slate-600 hover:text-orange-600 transition-colors font-medium">
                Settings
              </Link>
              
              <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-300 font-semibold">
                Logout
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
            <div className="md:hidden bg-white border-t border-gray-200 py-4">
              <div className="flex flex-col space-y-3 px-4">
                <Link href="/dashboard" className="text-slate-600 hover:text-orange-600 transition-colors font-medium">
                  Dashboard
                </Link>
                <Link href="/users" className="text-slate-600 hover:text-orange-600 transition-colors font-medium">
                  Users
                </Link>
                <Link href="/alerts" className="text-slate-600 hover:text-orange-600 transition-colors font-medium">
                  Alerts
                </Link>
                
                {/* Image AI Feature for Mobile */}
                <Link 
                  href="/image ai" 
                  className="text-slate-600 hover:text-orange-600 transition-colors font-medium flex items-center gap-2 bg-gradient-to-r from-orange-50 to-red-50 px-3 py-2 rounded-lg border border-orange-200"
                >
                  <Brain className="h-4 w-4 text-orange-600" />
                  Image AI Analyzer
                </Link>
                
                <Link href="/reports" className="text-slate-600 hover:text-orange-600 transition-colors font-medium">
                  Reports
                </Link>
                <Link href="/settings" className="text-slate-600 hover:text-orange-600 transition-colors font-medium">
                  Settings
                </Link>
                <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-300 font-semibold w-fit">
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Dashboard Content with Image AI Feature Card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Featured Image AI Section */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-6 text-white shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">AI Image Analyzer</h2>
                <p className="text-orange-100 mb-4">Upload disaster images for instant AI-powered safety analysis</p>
                <Link 
                  href="/image ai"
                  className="bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors inline-flex items-center gap-2"
                >
                  <Brain className="h-5 w-5" />
                  Launch AI Analyzer
                </Link>
              </div>
              <div className="hidden md:block">
                <div className="bg-white/20 p-4 rounded-lg">
                  <Camera className="h-12 w-12 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Image AI Quick Access Card */}
          <Link href="/image ai">
            <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-orange-200 hover:shadow-xl hover:border-orange-300 transition-all duration-300 cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-r from-orange-500 to-red-500 p-3 rounded-lg group-hover:scale-110 transition-transform">
                  <Brain className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Image AI</h3>
                  <p className="text-slate-600 text-sm">Analyze safety images</p>
                </div>
              </div>
              <div className="mt-4 text-xs text-orange-600 font-medium">
                🔥 Featured Tool
              </div>
            </div>
          </Link>

          {/* Other Quick Action Cards */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-4">
              <div className="bg-blue-500 p-3 rounded-lg">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Manage Users</h3>
                <p className="text-slate-600 text-sm">1,234 Active Users</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-4">
              <div className="bg-red-500 p-3 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Emergency Alerts</h3>
                <p className="text-slate-600 text-sm">3 Active Alerts</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-4">
              <div className="bg-green-500 p-3 rounded-lg">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Analytics</h3>
                <p className="text-slate-600 text-sm">View Reports</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Dashboard Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Activities */}
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Recent Activities</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg border border-orange-200">
                <Brain className="h-5 w-5 text-orange-600" />
                <span className="text-slate-700">AI analysis completed on safety equipment images</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-slate-700">New user registration: John Doe</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-slate-700">Emergency alert sent to all users</span>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Quick Stats</h2>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-slate-600">Total Users</span>
                <span className="font-semibold text-slate-900">1,234</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Active Alerts</span>
                <span className="font-semibold text-red-600">3</span>
              </div>
              <div className="flex justify-between border-t pt-2">
                <span className="text-slate-600">AI Analyses Today</span>
                <span className="font-semibold text-orange-600">23</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">System Status</span>
                <span className="font-semibold text-green-600">Online</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdministratorDashboard;