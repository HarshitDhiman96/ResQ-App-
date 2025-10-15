"use client"

import { useEffect } from "react"
import { useAuth } from "@/hooks/use-auth"

interface AuthProviderProps {
  children: React.ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const { initializeAuth } = useAuth()

  useEffect(() => {
    console.log('AuthProvider: Initializing authentication state listener')
    initializeAuth()
  }, [initializeAuth])

  return <>{children}</>
}