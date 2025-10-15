export type UserRole = "student" | "admin" | "authority"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  registeredRole: UserRole // The role they registered with
  institutionId?: string
  institutionName?: string
  region?: string
  avatar?: string
  isEmailVerified?: boolean
  otpVerified?: boolean
  lastOtpSent?: Date
}

export interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}

export interface LoginCredentials {
  email: string
  password: string
  role: UserRole
}

export interface RegisterData extends LoginCredentials {
  name: string
  institutionName?: string
  region?: string
}

export interface OTPVerificationData {
  email: string
  otp: string
  userId?: string
}

export interface OTPGenerationData {
  email: string
  name: string
  role: UserRole
  userId?: string
}
