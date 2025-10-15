"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, Shield, Users, Building, KeyRound, User } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import type { UserRole } from "@/types/auth"

// Demo users for testing
const demoUsers = [
  {
    id: "demo-student-001",
    name: "Alex Johnson",
    email: "alex.student@demo.com",
    role: "student" as UserRole,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
    institutionName: "Demo University",
    region: "Demo Region"
  },
  {
    id: "demo-admin-001",
    name: "Sarah Wilson",
    email: "sarah.admin@demo.com",
    role: "admin" as UserRole,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
    institutionName: "Demo Institute",
    region: "Demo Region"
  },
  {
    id: "demo-authority-001",
    name: "Michael Chen",
    email: "michael.authority@demo.com",
    role: "authority" as UserRole,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    institutionName: "Demo Authority",
    region: "Demo Region"
  }
]

interface LoginFormProps {
  onLoginSuccess?: () => void
}

export function LoginForm({ onLoginSuccess }: LoginFormProps) {
  const [userId, setUserId] = useState("")
  const [error, setError] = useState("")
  const [showDemoCredentials, setShowDemoCredentials] = useState(false)
  const { loginWithDemo, isLoading } = useAuth()
  const router = useRouter()

  const handleDemoLogin = async (demoUser: any) => {
    setError("")

    try {
      console.log('Starting Demo Login...', demoUser.name)
      await loginWithDemo(demoUser)
      console.log('Demo Login successful!')
      
      // Success - trigger login success callback
      onLoginSuccess?.()
    } catch (err: any) {
      console.error('Demo Login Error:', err)
      setError(err.message || "Demo login failed. Please try again.")
    }
  }

  const handleIdLogin = async () => {
    setError("")
    
    if (!userId.trim()) {
      setError("Please enter a user ID")
      return
    }

    try {
      const user = demoUsers.find(u => u.id === userId.trim() || u.email === userId.trim())
      
      if (!user) {
        setError("User ID not found. Please sign up first or use demo credentials.")
        return
      }

      console.log('Starting ID Login...', user.name)
      await loginWithDemo(user)
      console.log('ID Login successful!')
      
      // Success - trigger login success callback
      onLoginSuccess?.()
    } catch (err: any) {
      console.error('ID Login Error:', err)
      setError(err.message || "Login failed. Please try again.")
    }
  }

  const getRoleIcon = (role: UserRole) => {
    switch (role) {
      case "student":
        return <Users className="h-4 w-4" />
      case "admin":
        return <Building className="h-4 w-4" />
      case "authority":
        return <Shield className="h-4 w-4" />
    }
  }

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case "student":
        return "text-blue-600"
      case "admin":
        return "text-green-600"
      case "authority":
        return "text-red-600"
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold text-blue-600">Disaster Preparedness Platform</CardTitle>
        <CardDescription className="text-gray-600">Sign in with your user ID or try demo</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* User ID Input */}
        <div className="space-y-2">
          <Label htmlFor="userId">User ID or Email</Label>
          <Input
            id="userId"
            type="text"
            placeholder="Enter your user ID or email"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleIdLogin()}
          />
        </div>

        {/* ID Login Button */}
        <Button
          onClick={handleIdLogin}
          disabled={isLoading}
          className="w-full h-12 text-lg"
          size="lg"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-3 h-5 w-5 animate-spin" />
              Signing in...
            </>
          ) : (
            <>
              <KeyRound className="mr-3 h-5 w-5" />
              <span>Sign In</span>
            </>
          )}
        </Button>

        {/* Demo Credentials Toggle */}
        <div className="text-center">
          <Button 
            variant="outline" 
            onClick={() => setShowDemoCredentials(!showDemoCredentials)}
            className="w-full"
          >
            <User className="mr-2 h-4 w-4" />
            {showDemoCredentials ? 'Hide' : 'Show'} Demo Credentials
          </Button>
        </div>

        {/* Demo Credentials */}
        {showDemoCredentials && (
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-gray-700 text-center">Demo Users (Click to Login):</h3>
            <div className="grid gap-3">
              {demoUsers.map((user) => (
                <div
                  key={user.id}
                  className="p-3 border rounded-lg cursor-pointer transition-all hover:border-primary hover:bg-primary/5"
                  onClick={() => handleDemoLogin(user)}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0">
                      <img 
                        src={user.avatar} 
                        alt={user.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm">{user.name}</div>
                      <div className="text-xs text-gray-500">{user.email}</div>
                      <div className="text-xs text-gray-400">ID: {user.id}</div>
                    </div>
                    <div className={`p-2 rounded ${getRoleColor(user.role)}`}>
                      {getRoleIcon(user.role)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sign Up Link */}
        <div className="text-center text-sm">
          <span className="text-muted-foreground">Don't have an account? </span>
          <Button 
            variant="link" 
            className="p-0 h-auto font-semibold"
            onClick={() => router.push("/signup")}
          >
            Sign up
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
