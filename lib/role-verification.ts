"use client"

import { doc, getDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"
import type { User, UserRole } from "@/types/auth"

export interface RoleVerificationResult {
  isValid: boolean
  message?: string
  registeredRole?: UserRole
  attemptedRole?: UserRole
}

// Verify if user is trying to login with their registered role
export const verifyUserRole = async (
  userId: string, 
  attemptedRole: UserRole
): Promise<RoleVerificationResult> => {
  try {
    const userRef = doc(db, 'users', userId)
    const userSnap = await getDoc(userRef)
    
    if (!userSnap.exists()) {
      return {
        isValid: false,
        message: "User account not found. Please contact support."
      }
    }
    
    const userData = userSnap.data()
    const registeredRole = userData.registeredRole || userData.role
    
    // Check if the attempted role matches the registered role
    if (registeredRole !== attemptedRole) {
      return {
        isValid: false,
        message: `Access denied. You are registered as a ${getRoleDisplayName(registeredRole)}, but trying to access ${getRoleDisplayName(attemptedRole)} portal. Please select your correct role type.`,
        registeredRole,
        attemptedRole
      }
    }
    
    return {
      isValid: true,
      registeredRole,
      attemptedRole
    }
  } catch (error) {
    console.error("Error verifying user role:", error)
    return {
      isValid: false,
      message: "Failed to verify user role. Please try again."
    }
  }
}

// Get user's registered role from database
export const getUserRegisteredRole = async (userId: string): Promise<UserRole | null> => {
  try {
    const userRef = doc(db, 'users', userId)
    const userSnap = await getDoc(userRef)
    
    if (!userSnap.exists()) {
      return null
    }
    
    const userData = userSnap.data()
    return userData.registeredRole || userData.role || null
  } catch (error) {
    console.error("Error getting user registered role:", error)
    return null
  }
}

// Get display name for role
export const getRoleDisplayName = (role: UserRole): string => {
  switch (role) {
    case "student":
      return "Student"
    case "admin":
      return "Institute Administrator"
    case "authority":
      return "Disaster Management Authority"
    default:
      return role
  }
}

// Get role description
export const getRoleDescription = (role: UserRole): string => {
  switch (role) {
    case "student":
      return "Access learning modules, quizzes, and safety drills"
    case "admin":
      return "Manage institution, students, disaster preparedness activities, image upload with AI safety analysis, and access organizational analytics"
    case "authority":
      return "Monitor regional disaster management and issue alerts"
    default:
      return "Access platform features"
  }
}

// Get available dashboard routes for role
export const getRoleDashboardRoute = (role: UserRole): string => {
  switch (role) {
    case "student":
      return "/student"
    case "admin":
      return "/admin"
    case "authority":
      return "/authority"
    default:
      return "/student"
  }
}

// Check if user has access to specific features based on role
export const hasRoleAccess = (userRole: UserRole, requiredRole: UserRole | UserRole[]): boolean => {
  if (Array.isArray(requiredRole)) {
    return requiredRole.includes(userRole)
  }
  return userRole === requiredRole
}

// Get role-specific permissions
export const getRolePermissions = (role: UserRole): string[] => {
  switch (role) {
    case "student":
      return [
        "access_learning_modules",
        "take_quizzes", 
        "participate_drills",
        "view_leaderboard",
        "receive_alerts"
      ]
    case "admin":
      return [
        "manage_students",
        "create_drills",
        "view_analytics",
        "upload_images",
        "manage_institution",
        "access_ai_tools",
        "access_analytics",
        "manage_organization",
        "view_performance_data",
        "ai_safety_analysis"
      ]
    case "authority":
      return [
        "issue_alerts",
        "view_regional_data",
        "manage_institutions",
        "access_emergency_tools",
        "view_all_analytics"
      ]
    default:
      return []
  }
}

// Validate role transition (if users want to change roles)
export const canChangeRole = (currentRole: UserRole, newRole: UserRole): boolean => {
  // Define allowed role transitions
  const allowedTransitions: Record<UserRole, UserRole[]> = {
    student: [], // Students cannot change roles
    admin: [], // Admins cannot change roles (they have all organizational features)
    authority: [] // Authority users cannot change roles
  }
  
  return allowedTransitions[currentRole]?.includes(newRole) || false
}

// Get role hierarchy level (for access control)
export const getRoleLevel = (role: UserRole): number => {
  switch (role) {
    case "student":
      return 1
    case "admin":
      return 3 // Elevated to include organizational features
    case "authority":
      return 4
    default:
      return 0
  }
}

// Check if user role has higher access level than required
export const hasHigherAccess = (userRole: UserRole, requiredRole: UserRole): boolean => {
  return getRoleLevel(userRole) >= getRoleLevel(requiredRole)
}