"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { LoginForm } from "@/components/auth/login-form"
import { useAuth } from "@/hooks/use-auth"
import { ThemeProvider } from "@/components/theme-provider"

export default function LoginPage() {
  const { isAuthenticated, user, isLoading } = useAuth()
  const router = useRouter()
  const [hasRedirected, setHasRedirected] = useState(false)
  const [isInitialLoad, setIsInitialLoad] = useState(true)
  const [shouldRedirect, setShouldRedirect] = useState(false)

  // Debug: Log authentication state
  useEffect(() => {
    console.log('LoginPage - Auth State:', { isAuthenticated, user, isLoading, hasRedirected, isInitialLoad, shouldRedirect })
  }, [isAuthenticated, user, isLoading, hasRedirected, isInitialLoad, shouldRedirect])

  // Mark initial load as complete after first render
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitialLoad(false)
    }, 500) // Small delay to prevent auto-redirects on page refresh
    
    return () => clearTimeout(timer)
  }, [])

  // Handle authentication state changes
  useEffect(() => {
    // Don't redirect during initial loading, if already redirected, or on initial page load (unless explicitly triggered)
    if (isLoading || hasRedirected || (isInitialLoad && !shouldRedirect)) return
    
    // Only redirect authenticated users after explicit login or when shouldRedirect is true
    if (isAuthenticated && user && (shouldRedirect || !isInitialLoad)) {
      console.log('Redirecting authenticated user after explicit login:', user)
      setHasRedirected(true)
      setShouldRedirect(false)
      
      // Use router.replace to prevent back navigation to login page
      switch (user.role) {
        case "student":
          router.replace("/student")
          break
        case "admin":
          router.replace("/admin")
          break
        case "authority":
          router.replace("/authority")
          break
        default:
          console.log('Unknown role, staying on login page')
          setHasRedirected(false)
      }
    }
  }, [isAuthenticated, user, isLoading, router, hasRedirected, isInitialLoad, shouldRedirect])

  // Reset redirect flag when user logs out
  useEffect(() => {
    if (!isAuthenticated && !isLoading) {
      setHasRedirected(false)
      setIsInitialLoad(false) // Reset initial load flag on logout
      setShouldRedirect(false)
    }
  }, [isAuthenticated, isLoading])

  // Function to trigger redirect after successful login
  const handleLoginSuccess = () => {
    console.log('Login success triggered, enabling redirect')
    setShouldRedirect(true)
    setIsInitialLoad(false)
  }

  // Show loading state
  if (isLoading) {
    return (
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center p-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading...</p>
          </div>
        </div>
      </ThemeProvider>
    )
  }

  // If authenticated and redirecting, show loading
  if (isAuthenticated && user && hasRedirected) {
    return (
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center p-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Redirecting to dashboard...</p>
          </div>
        </div>
      </ThemeProvider>
    )
  }

  // Show login form
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-blue-600 mb-2">Disaster Preparedness</h1>
            <p className="text-gray-600 text-lg">Empowering schools and institutions across India</p>
          </div>
          <LoginForm onLoginSuccess={handleLoginSuccess} />
        </div>
      </div>
    </ThemeProvider>
  )
}