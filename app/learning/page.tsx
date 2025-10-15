"use client"

import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { useEffect } from "react"
import { Navbar } from "@/components/layout/navbar"
import { LearningModules } from "@/components/student/learning-modules"
import { ThemeProvider } from "@/components/theme-provider"

export default function LearningModulesPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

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

  const handleStartModule = (moduleId: string) => {
    // Route to specific module based on type
    const moduleRoutes: Record<string, string> = {
      "fire-basics": "/learning/video/fire-basics",
      "earthquake-response": "/learning/video/earthquake-response", 
      "flood-preparedness": "/learning/game/flood-preparedness",
      "first-aid-basics": "/learning/video/first-aid-basics",
      "evacuation-quiz-3d": "/learning/game/evacuation-quiz-3d"
    }

    const route = moduleRoutes[moduleId] || `/learning/module/${moduleId}`
    router.push(route)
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
          <LearningModules onStartModule={handleStartModule} />
        </main>
      </div>
    </ThemeProvider>
  )
}