"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

interface Alert {
  id: string
  title: string
  message: string
  severity: "low" | "medium" | "high" | "critical"
  type: "weather" | "earthquake" | "flood" | "fire" | "general"
  region: string
  targetInstitutions: number
  sentAt: string
  status: "active" | "resolved" | "expired"
  authorityId: string
}

interface AlertStore {
  alerts: Alert[]
  addAlert: (alert: Omit<Alert, "id" | "sentAt" | "status">) => void
  resolveAlert: (alertId: string) => void
  getActiveAlerts: () => Alert[]
  getAlertsForRegion: (region: string) => Alert[]
}

export const useAlerts = create<AlertStore>()(
  persist(
    (set, get) => ({
      alerts: [
        {
          id: "1",
          title: "Heavy Rainfall Warning",
          message:
            "IMD has issued a heavy rainfall warning for Delhi NCR. All institutions should review flood preparedness protocols.",
          severity: "high",
          type: "weather",
          region: "Delhi NCR",
          targetInstitutions: 45,
          sentAt: "2 hours ago",
          status: "active",
          authorityId: "auth1",
        },
      ],
      addAlert: (alertData) => {
        const alert: Alert = {
          ...alertData,
          id: Date.now().toString(),
          sentAt: new Date().toLocaleString(),
          status: "active",
        }
        set((state) => ({ alerts: [alert, ...state.alerts] }))
      },
      resolveAlert: (alertId) => {
        set((state) => ({
          alerts: state.alerts.map((alert) =>
            alert.id === alertId ? { ...alert, status: "resolved" as const } : alert,
          ),
        }))
      },
      getActiveAlerts: () => {
        return get().alerts.filter((alert) => alert.status === "active")
      },
      getAlertsForRegion: (region) => {
        return get().alerts.filter(
          (alert) => alert.region.toLowerCase().includes(region.toLowerCase()) && alert.status === "active",
        )
      },
    }),
    {
      name: "alerts-storage",
    },
  ),
)
