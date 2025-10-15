"use client"

import { useRouter, useParams } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { useEffect } from "react"
import { Navbar } from "@/components/layout/navbar"
import { VideoPlayer } from "@/components/student/video-player"
import { ThemeProvider } from "@/components/theme-provider"

export default function VideoLearningPage() {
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

  const handleComplete = (moduleId: string, timeWatched: number, score: number) => {
    // Handle module completion
    console.log("Module completed:", { moduleId, timeWatched, score })
    // Could update user progress, award points, etc.
  }

  const handleProgress = (moduleId: string, progress: number) => {
    // Handle progress updates
    console.log("Progress update:", { moduleId, progress })
    // Could save progress to backend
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
          <VideoPlayer 
            moduleId={moduleId}
            onComplete={handleComplete}
            onProgress={handleProgress}
            onBackToDashboard={handleBackToDashboard}
          />
        </main>
      </div>
    </ThemeProvider>
  )
}