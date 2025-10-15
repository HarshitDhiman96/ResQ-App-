"use client"

import { useRouter, useParams } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { useEffect } from "react"
import { Navbar } from "@/components/layout/navbar"
import { GamifiedQuiz } from "@/components/student/gamified-quiz"
import { ThemeProvider } from "@/components/theme-provider"

export default function GameLearningPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const params = useParams()
  const moduleId = params.moduleId as string

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
      return
    }

    if (user?.role !== "student") {
      router.push("/")
      return
    }
  }, [isAuthenticated, user, router])

  const handleComplete = (results: any) => {
    // Handle game completion
    console.log("Game completed:", results)
    // Could update user progress, award points, etc.
  }

  const handleBackToDashboard = () => {
    router.push("/learning")
  }

  if (!isAuthenticated || user?.role !== "student") {
    return (
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading...</p>
          </div>
        </div>
      </ThemeProvider>
    )
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-6">
          <GamifiedQuiz 
            moduleId={moduleId}
            onComplete={handleComplete}
            onBackToDashboard={handleBackToDashboard}
          />
        </main>
      </div>
    </ThemeProvider>
  )
}