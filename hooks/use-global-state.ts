"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

interface Alert {
  id: string
  title: string
  message: string
  type: "emergency" | "drill" | "info" | "warning"
  priority: "low" | "medium" | "high" | "critical"
  timestamp: string
  issuedBy: string
  targetAudience: string[]
  location?: string
  isRead: boolean
}

interface Drill {
  id: string
  title: string
  type: "fire" | "earthquake" | "flood" | "general"
  date: string
  time: string
  location: string
  description: string
  participants: number
  status: "upcoming" | "active" | "completed" | "cancelled"
  isVirtual: boolean
  scheduledBy: string
  targetInstitutes: string[]
}

interface Institute {
  id: string
  name: string
  location: string
  coordinates: { lat: number; lng: number }
  preparednessScore: number
  totalStudents: number
  completedDrills: number
  lastAssessment: string
  contactPerson: string
  phone: string
  email: string
  safetyImages: Array<{
    id: string
    url: string
    analysis: string
    score: number
    uploadedAt: string
  }>
}

interface GlobalState {
  alerts: Alert[]
  drills: Drill[]
  institutes: Institute[]
  currentUser: any

  // Alert actions
  addAlert: (alert: Omit<Alert, "id" | "timestamp" | "isRead">) => void
  markAlertAsRead: (alertId: string) => void
  clearAlerts: () => void

  // Drill actions
  addDrill: (drill: Omit<Drill, "id">) => void
  updateDrillStatus: (drillId: string, status: Drill["status"]) => void

  // Institute actions
  updateInstitute: (instituteId: string, updates: Partial<Institute>) => void
  addSafetyImage: (instituteId: string, image: Institute["safetyImages"][0]) => void
}

export const useGlobalState = create<GlobalState>()(
  persist(
    (set, get) => ({
      alerts: [
        {
          id: "1",
          title: "Emergency Drill Alert",
          message: "Mandatory fire drill scheduled for all institutes in Mumbai region",
          type: "drill",
          priority: "high",
          timestamp: new Date().toISOString(),
          issuedBy: "Mumbai Disaster Management Authority",
          targetAudience: ["students", "admin"],
          location: "Mumbai Region",
          isRead: false,
        },
      ],
      drills: [
        {
          id: "1",
          title: "Monthly Fire Drill",
          type: "fire",
          date: "2024-12-15",
          time: "14:00",
          location: "Main Building",
          description: "Comprehensive fire evacuation drill for all students and staff",
          participants: 450,
          status: "upcoming",
          isVirtual: false,
          scheduledBy: "Admin",
          targetInstitutes: ["inst-1", "inst-2"],
        },
        {
          id: "2",
          title: "Earthquake Simulation",
          type: "earthquake",
          date: "2024-12-20",
          time: "10:30",
          location: "Virtual Platform",
          description: "Interactive earthquake response simulation",
          participants: 320,
          status: "upcoming",
          isVirtual: true,
          scheduledBy: "Authority",
          targetInstitutes: ["inst-1"],
        },
      ],
      institutes: [
        {
          id: "inst-1",
          name: "Mumbai Technical Institute",
          location: "Bandra, Mumbai",
          coordinates: { lat: 19.0596, lng: 72.8295 },
          preparednessScore: 85,
          totalStudents: 1200,
          completedDrills: 12,
          lastAssessment: "2024-12-01",
          contactPerson: "Dr. Rajesh Kumar",
          phone: "+91 98765 43210",
          email: "admin@mti.edu.in",
          safetyImages: [],
        },
        {
          id: "inst-2",
          name: "Delhi Engineering College",
          location: "Connaught Place, Delhi",
          coordinates: { lat: 28.6139, lng: 77.209 },
          preparednessScore: 78,
          totalStudents: 800,
          completedDrills: 8,
          lastAssessment: "2024-11-28",
          contactPerson: "Prof. Sunita Sharma",
          phone: "+91 98765 43211",
          email: "admin@dec.edu.in",
          safetyImages: [],
        },
      ],
      currentUser: null,

      addAlert: (alertData) =>
        set((state) => ({
          alerts: [
            {
              ...alertData,
              id: Date.now().toString(),
              timestamp: new Date().toISOString(),
              isRead: false,
            },
            ...state.alerts,
          ],
        })),

      markAlertAsRead: (alertId) =>
        set((state) => ({
          alerts: state.alerts.map((alert) => (alert.id === alertId ? { ...alert, isRead: true } : alert)),
        })),

      clearAlerts: () => set({ alerts: [] }),

      addDrill: (drillData) =>
        set((state) => ({
          drills: [
            {
              ...drillData,
              id: Date.now().toString(),
            },
            ...state.drills,
          ],
        })),

      updateDrillStatus: (drillId, status) =>
        set((state) => ({
          drills: state.drills.map((drill) => (drill.id === drillId ? { ...drill, status } : drill)),
        })),

      updateInstitute: (instituteId, updates) =>
        set((state) => ({
          institutes: state.institutes.map((institute) =>
            institute.id === instituteId ? { ...institute, ...updates } : institute,
          ),
        })),

      addSafetyImage: (instituteId, image) =>
        set((state) => ({
          institutes: state.institutes.map((institute) =>
            institute.id === instituteId
              ? { ...institute, safetyImages: [image, ...institute.safetyImages] }
              : institute,
          ),
        })),
    }),
    {
      name: "disaster-platform-storage",
    },
  ),
)
