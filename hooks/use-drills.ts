"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

interface Drill {
  id: string
  title: string
  type: "fire" | "earthquake" | "flood" | "general"
  date: string
  time: string
  location: string
  description: string
  participants: number
  status: "scheduled" | "active" | "completed"
  isVirtual: boolean
  institutionId?: string
  authorityId?: string
  createdBy: string
}

interface DrillStore {
  drills: Drill[]
  addDrill: (drill: Omit<Drill, "id" | "participants">) => void
  updateDrill: (id: string, updates: Partial<Drill>) => void
  deleteDrill: (id: string) => void
  getDrillsForInstitution: (institutionId: string) => Drill[]
  getUpcomingDrills: () => Drill[]
}

export const useDrills = create<DrillStore>()(
  persist(
    (set, get) => ({
      drills: [
        {
          id: "1",
          title: "Monthly Fire Drill",
          type: "fire",
          date: "2024-12-15",
          time: "14:00",
          location: "Main Building",
          description: "Routine fire evacuation drill for all students and staff",
          participants: 450,
          status: "scheduled",
          isVirtual: false,
          createdBy: "admin",
        },
        {
          id: "2",
          title: "Earthquake Simulation",
          type: "earthquake",
          date: "2024-12-20",
          time: "10:30",
          location: "Virtual Platform",
          description: "Virtual earthquake response training",
          participants: 320,
          status: "scheduled",
          isVirtual: true,
          createdBy: "authority",
        },
      ],
      addDrill: (drillData) => {
        const drill: Drill = {
          ...drillData,
          id: Date.now().toString(),
          participants: 0,
        }
        set((state) => ({ drills: [...state.drills, drill] }))
      },
      updateDrill: (id, updates) => {
        set((state) => ({
          drills: state.drills.map((drill) => (drill.id === id ? { ...drill, ...updates } : drill)),
        }))
      },
      deleteDrill: (id) => {
        set((state) => ({
          drills: state.drills.filter((drill) => drill.id !== id),
        }))
      },
      getDrillsForInstitution: (institutionId) => {
        return get().drills.filter((drill) => drill.institutionId === institutionId || !drill.institutionId)
      },
      getUpcomingDrills: () => {
        const now = new Date()
        return get().drills.filter((drill) => {
          const drillDate = new Date(drill.date)
          return drillDate >= now && drill.status === "scheduled"
        })
      },
    }),
    {
      name: "drills-storage",
    },
  ),
)
