"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ThemeProvider } from "@/components/theme-provider"
import { 
  Shield, 
  BookOpen, 
  Trophy, 
  Gamepad2, 
  Star, 
  Clock, 
  CheckCircle,
  Moon,
  Sun,
  Menu,
  Smartphone,
  Monitor,
  Tablet,
  Palette
} from "lucide-react"
import { useTheme } from "next-themes"

export default function FeaturesShowcase() {
  const { theme, setTheme } = useTheme()
  const [activeDemo, setActiveDemo] = useState("responsive")

  const features = [
    {
      id: "responsive",
      title: "Fully Responsive Design",
      icon: <Smartphone className="h-6 w-6" />,
      description: "Seamless experience across all devices - mobile, tablet, and desktop"
    },
    {
      id: "firebase",
      title: "Firebase Authentication",
      icon: <Shield className="h-6 w-6" />,
      description: "Secure user authentication with Firebase backend"
    },
    {
      id: "navigation",
      title: "Smart Logo Navigation",
      icon: <Menu className="h-6 w-6" />,
      description: "Logo click takes users to their role-specific dashboard"
    },
    {
      id: "darkmode",
      title: "Enhanced Dark Mode",
      icon: <Palette className="h-6 w-6" />,
      description: "Improved dark theme with better contrast and visibility"
    }
  ]

  const responsiveBreakpoints = [
    { name: "Mobile", icon: <Smartphone className="h-5 w-5" />, width: "320px-640px" },
    { name: "Tablet", icon: <Tablet className="h-5 w-5" />, width: "641px-1024px" },
    { name: "Desktop", icon: <Monitor className="h-5 w-5" />, width: "1025px+" }
  ]

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">DisasterPrep Features</span>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8 space-y-8">
          {/* Hero Section */}
          <div className="text-center space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
              Enhanced Disaster Management Platform
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Now with responsive design, Firebase authentication, improved navigation, and enhanced dark mode
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <Card 
                key={feature.id}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  activeDemo === feature.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setActiveDemo(feature.id)}
              >
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-3">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Demo Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {features.find(f => f.id === activeDemo)?.icon}
                {features.find(f => f.id === activeDemo)?.title} Demo
              </CardTitle>
            </CardHeader>
            <CardContent>
              {activeDemo === "responsive" && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {responsiveBreakpoints.map((bp) => (
                      <div key={bp.name} className="text-center p-4 border rounded-lg">
                        <div className="flex items-center justify-center mb-2">
                          {bp.icon}
                        </div>
                        <h3 className="font-semibold">{bp.name}</h3>
                        <p className="text-sm text-muted-foreground">{bp.width}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <h4 className="font-semibold mb-2">Responsive Features:</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Adaptive grid layouts that work on all screen sizes</li>
                      <li>• Mobile-first navigation with hamburger menu</li>
                      <li>• Scalable text and icons for better readability</li>
                      <li>• Touch-friendly interface elements</li>
                    </ul>
                  </div>
                </div>
              )}

              {activeDemo === "firebase" && (
                <div className="space-y-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <h4 className="font-semibold mb-2">Firebase Integration:</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Secure email/password authentication</li>
                      <li>• Real-time user state management</li>
                      <li>• Automatic session persistence</li>
                      <li>• Fallback to mock authentication for demo</li>
                    </ul>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    Environment variables needed for full Firebase functionality
                  </Badge>
                </div>
              )}

              {activeDemo === "navigation" && (
                <div className="space-y-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <h4 className="font-semibold mb-2">Smart Navigation:</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Logo click navigates to role-specific dashboard</li>
                      <li>• Student → /student, Admin → /admin, Authority → /authority</li>
                      <li>• Responsive navigation menu for mobile devices</li>
                      <li>• Context-aware navigation items based on user role</li>
                    </ul>
                  </div>
                </div>
              )}

              {activeDemo === "darkmode" && (
                <div className="space-y-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <h4 className="font-semibold mb-2">Dark Mode Improvements:</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Enhanced color contrast for better readability</li>
                      <li>• Fixed button visibility issues in dark theme</li>
                      <li>• Improved border and background colors</li>
                      <li>• Better focus states and interactive elements</li>
                    </ul>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <Button size="sm">Primary Button</Button>
                    <Button size="sm" variant="outline">Outline Button</Button>
                    <Button size="sm" variant="ghost">Ghost Button</Button>
                    <Button size="sm" variant="secondary">Secondary Button</Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Learning Modules Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-6 w-6" />
                Enhanced Learning Modules
              </CardTitle>
              <CardDescription>
                Fully responsive learning experience with video players, 3D games, and reward systems
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <BookOpen className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                  <h4 className="font-semibold text-sm">Video Learning</h4>
                  <p className="text-xs text-muted-foreground">Interactive video player</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <Gamepad2 className="h-8 w-8 mx-auto mb-2 text-green-500" />
                  <h4 className="font-semibold text-sm">3D Games</h4>
                  <p className="text-xs text-muted-foreground">Immersive 3D scenarios</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <Trophy className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
                  <h4 className="font-semibold text-sm">Rewards</h4>
                  <p className="text-xs text-muted-foreground">Points & badges system</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <CheckCircle className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                  <h4 className="font-semibold text-sm">Progress</h4>
                  <p className="text-xs text-muted-foreground">Track learning journey</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Links */}
          <Card>
            <CardHeader>
              <CardTitle>Try the Platform</CardTitle>
              <CardDescription>
                Use the demo credentials to experience the enhanced platform
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Student Experience</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Email: student@school.edu<br/>
                    Password: demo123
                  </p>
                  <Button size="sm" className="w-full" onClick={() => window.location.href = "/"}>
                    Try Student Dashboard
                  </Button>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Admin Experience</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Email: admin@school.edu<br/>
                    Password: demo123
                  </p>
                  <Button size="sm" variant="outline" className="w-full" onClick={() => window.location.href = "/"}>
                    Try Admin Dashboard
                  </Button>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Authority Experience</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Email: authority@ndma.gov.in<br/>
                    Password: demo123
                  </p>
                  <Button size="sm" variant="secondary" className="w-full" onClick={() => window.location.href = "/"}>
                    Try Authority Dashboard
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </ThemeProvider>
  )
}