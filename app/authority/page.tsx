"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { Navbar } from "@/components/layout/navbar"
import { RegionalOverview } from "@/components/authority/regional-overview"
import { InstitutionRatings } from "@/components/authority/institution-ratings"
import { EmergencyAlerts } from "@/components/authority/emergency-alerts"
import { RegionalAnalytics } from "@/components/authority/regional-analytics"
import { ThemeProvider } from "@/components/theme-provider"
import { FloatingChatbot } from "@/components/ai/floating-chatbot"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { InstituteDetailsModal } from "@/components/authority/institute-details-modal"
import { getAvatarUrl, getInitials } from "@/lib/avatar-utils"

// Mock data for demo
const mockStats = {
  totalInstitutions: 125,
  activeInstitutions: 118,
  totalStudents: 45000,
  averagePreparedness: 78,
  criticalAlerts: 2,
  scheduledDrills: 15,
  regionCoverage: 95,
  lastUpdate: "2 hours ago",
}

const mockInstitutions = [
  {
    id: "1",
    name: "Delhi Public School, Vasant Kunj",
    location: "Delhi",
    type: "school" as const,
    students: 1200,
    preparednessScore: 92,
    safetyGrade: "A" as const,
    lastDrill: "Nov 28, 2024",
    criticalIssues: 0,
    status: "compliant" as const,
  },
  {
    id: "2",
    name: "Jawaharlal Nehru University",
    location: "Delhi",
    type: "university" as const,
    students: 8500,
    preparednessScore: 85,
    safetyGrade: "B" as const,
    lastDrill: "Dec 1, 2024",
    criticalIssues: 1,
    status: "warning" as const,
  },
  {
    id: "3",
    name: "St. Stephen's College",
    location: "Delhi",
    type: "college" as const,
    students: 3200,
    preparednessScore: 65,
    safetyGrade: "C" as const,
    lastDrill: "Oct 15, 2024",
    criticalIssues: 3,
    status: "critical" as const,
  },
]

const mockAlerts = [
  {
    id: "1",
    title: "Heavy Rainfall Warning",
    message:
      "IMD has issued a heavy rainfall warning for Delhi NCR. All institutions should review flood preparedness protocols.",
    severity: "high" as const,
    type: "weather" as const,
    region: "Delhi NCR",
    targetInstitutions: 45,
    sentAt: "2 hours ago",
    status: "active" as const,
  },
  {
    id: "2",
    title: "Air Quality Alert",
    message: "Air quality has reached severe levels. Consider indoor activities and ensure proper ventilation systems.",
    severity: "medium" as const,
    type: "general" as const,
    region: "Delhi",
    targetInstitutions: 80,
    sentAt: "1 day ago",
    status: "resolved" as const,
  },
]

const mockPreparednessData = [
  { month: "Jul", averageScore: 72, institutions: 120 },
  { month: "Aug", averageScore: 74, institutions: 122 },
  { month: "Sep", averageScore: 76, institutions: 123 },
  { month: "Oct", averageScore: 75, institutions: 124 },
  { month: "Nov", averageScore: 78, institutions: 125 },
  { month: "Dec", averageScore: 78, institutions: 125 },
]

const mockDrillData = [
  { type: "Fire", completed: 95, scheduled: 100, participation: 92 },
  { type: "Earthquake", completed: 78, scheduled: 85, participation: 88 },
  { type: "Flood", completed: 65, scheduled: 75, participation: 85 },
  { type: "General", completed: 88, scheduled: 90, participation: 90 },
]

export default function AuthorityDashboard() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [alerts, setAlerts] = useState(mockAlerts)
  const [selectedInstitute, setSelectedInstitute] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/")
      return
    }

    if (user?.role !== "authority") {
      router.push("/")
      return
    }

    setIsLoading(false)
  }, [isAuthenticated, user, router])

  const handleViewInstitutionDetails = (institutionId: string) => {
    const institute = mockInstitutions.find((inst) => inst.id === institutionId)
    if (institute) {
      setSelectedInstitute(institute)
      setIsModalOpen(true)
    }
  }

  const handleScheduleMassDrill = () => {
    console.log("Schedule mass drill")
  }

  const handleSendAlert = (newAlert: any) => {
    const alert = {
      ...newAlert,
      id: Date.now().toString(),
      sentAt: "Just now",
      status: "active" as const,
    }
    setAlerts([alert, ...alerts])
  }

  const handleResolveAlert = (alertId: string) => {
    setAlerts(prev => prev.map((alert) => (alert.id === alertId ? { ...alert, status: "resolved" as any } : alert)))
  }

  if (isLoading) {
    return (
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading dashboard...</p>
          </div>
        </div>
      </ThemeProvider>
    )
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <div className="min-h-screen bg-background">
        <Navbar />

        <main className="container mx-auto px-4 py-6 space-y-6">
          {/* Welcome Section with User Profile */}
          <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-lg p-6 mb-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex-shrink-0">
                <Avatar className="h-16 w-16 border-2 border-red-500">
                  <AvatarImage 
                    src={user?.avatar || getAvatarUrl(user || { name: 'User' }, 64)} 
                    alt={user?.name || "User"}
                    className="object-cover"
                    onError={(e) => {
                      // Fallback to generated avatar on error
                      const target = e.target as HTMLImageElement
                      target.src = getAvatarUrl({ name: user?.name || 'User' }, 64)
                    }}
                  />
                  <AvatarFallback className="bg-gradient-to-br from-red-500 to-orange-600 text-white text-lg font-semibold">
                    {getInitials(user?.name || 'User')}
                  </AvatarFallback>
                </Avatar>
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-balance flex items-center gap-2">
                  Welcome, {user?.name || "Authority"} 👋
                </h1>
                <p className="text-muted-foreground text-pretty flex items-center gap-2 mt-1">
                  {user?.region && (
                    <>
                      <span className="text-sm">Region: {user.region}</span>
                      {user?.email && (
                        <>
                          <span className="text-xs">•</span>
                          <span className="text-sm">{user.email}</span>
                        </>
                      )}
                    </>
                  )}
                  {!user?.region && user?.email && (
                    <span className="text-sm">{user.email}</span>
                  )}
                </p>
                <p className="text-muted-foreground text-pretty mt-2">
                  Monitor and coordinate disaster preparedness across {user?.region || "your region"}.
                </p>
              </div>
            </div>
          </div>

          {/* Regional Overview */}
          <RegionalOverview stats={mockStats} />

          {/* Main Content Tabs */}
          <Tabs defaultValue="institutions" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="institutions">Institutions</TabsTrigger>
              <TabsTrigger value="alerts">Emergency Alerts</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="institutions" className="space-y-6">
              <InstitutionRatings
                institutions={mockInstitutions}
                onViewDetails={handleViewInstitutionDetails}
                onScheduleMassDrill={handleScheduleMassDrill}
              />
            </TabsContent>

            <TabsContent value="alerts" className="space-y-6">
              <EmergencyAlerts alerts={alerts} onSendAlert={handleSendAlert} onResolveAlert={handleResolveAlert} />
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <RegionalAnalytics preparednessData={mockPreparednessData} drillData={mockDrillData} />
            </TabsContent>
          </Tabs>

          {/* Institute Details Modal */}
          <InstituteDetailsModal
            institute={selectedInstitute}
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
          />
        </main>

        {/* Floating AI Chatbot */}
        <FloatingChatbot />
      </div>
    </ThemeProvider>
  )
}
