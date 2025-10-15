"use client"

import { doc, setDoc, getDoc, updateDoc, deleteDoc } from "firebase/firestore"
import { db } from "@/lib/firebase"
import type { OTPVerificationData, OTPGenerationData } from "@/types/auth"

// Generate a 6-digit OTP
export const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

// Store OTP in Firestore with expiration
export const storeOTP = async (data: OTPGenerationData): Promise<string> => {
  const otp = generateOTP()
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000) // 10 minutes from now
  
  const otpRef = doc(db, 'otps', data.email)
  
  // Only include userId if it's defined
  const otpData: any = {
    otp,
    email: data.email,
    name: data.name,
    role: data.role,
    expiresAt,
    createdAt: new Date(),
    verified: false,
    attempts: 0
  }
  
  // Only add userId if it exists
  if (data.userId) {
    otpData.userId = data.userId
  }
  
  await setDoc(otpRef, otpData)
  
  return otp
}

// Verify OTP
export const verifyOTP = async (data: OTPVerificationData): Promise<boolean> => {
  const otpRef = doc(db, 'otps', data.email)
  const otpSnap = await getDoc(otpRef)
  
  if (!otpSnap.exists()) {
    throw new Error("OTP not found or expired")
  }
  
  const otpData = otpSnap.data()
  
  // Check if OTP has expired
  if (new Date() > otpData.expiresAt.toDate()) {
    await deleteDoc(otpRef)
    throw new Error("OTP has expired. Please request a new one.")
  }
  
  // Check if OTP has been verified already
  if (otpData.verified) {
    throw new Error("OTP has already been used")
  }
  
  // Check attempts limit
  if (otpData.attempts >= 3) {
    await deleteDoc(otpRef)
    throw new Error("Too many failed attempts. Please request a new OTP.")
  }
  
  // Verify OTP
  if (otpData.otp !== data.otp) {
    // Increment attempts
    await updateDoc(otpRef, {
      attempts: otpData.attempts + 1
    })
    throw new Error("Invalid OTP. Please try again.")
  }
  
  // Mark as verified
  await updateDoc(otpRef, {
    verified: true,
    verifiedAt: new Date()
  })
  
  return true
}

// Get OTP data for user
export const getOTPData = async (email: string) => {
  const otpRef = doc(db, 'otps', email)
  const otpSnap = await getDoc(otpRef)
  
  if (!otpSnap.exists()) {
    return null
  }
  
  return otpSnap.data()
}

// Delete OTP after successful verification
export const cleanupOTP = async (email: string): Promise<void> => {
  const otpRef = doc(db, 'otps', email)
  await deleteDoc(otpRef)
}

// Send OTP via email (simulated for now - in production, use a service like SendGrid, Nodemailer, etc.)
export const sendOTPEmail = async (email: string, otp: string, name: string): Promise<void> => {
  // For development, we'll just log the OTP immediately without delay
  console.log(`
🔐 OTP VERIFICATION CODE 🔐`)
  console.log(`Email: ${email}`)
  console.log(`Name: ${name}`)
  console.log(`OTP: ${otp}`)
  console.log(`⏰ Expires in 10 minutes`)
  console.log(`\n✅ Copy this OTP: ${otp}\n`)
  
  // In production, replace this with actual email service
  // For now, return immediately to avoid delays
  return Promise.resolve()
}

// Check if user can request new OTP (rate limiting)
export const canRequestNewOTP = async (email: string): Promise<boolean> => {
  const otpData = await getOTPData(email)
  
  if (!otpData) {
    return true // No existing OTP, can request
  }
  
  const lastSent = otpData.createdAt.toDate()
  const now = new Date()
  const timeDiff = now.getTime() - lastSent.getTime()
  const oneMinute = 60 * 1000
  
  return timeDiff >= oneMinute // Can request new OTP after 1 minute
}

// Resend OTP
export const resendOTP = async (email: string): Promise<void> => {
  const canRequest = await canRequestNewOTP(email)
  
  if (!canRequest) {
    throw new Error("Please wait before requesting a new OTP")
  }
  
  const existingOTPData = await getOTPData(email)
  
  if (!existingOTPData) {
    throw new Error("No active OTP session found")
  }
  
  // Generate and store new OTP with proper data structure
  const otpGenerationData: OTPGenerationData = {
    email,
    name: existingOTPData.name,
    role: existingOTPData.role
  }
  
  // Only add userId if it exists in the existing data
  if (existingOTPData.userId) {
    otpGenerationData.userId = existingOTPData.userId
  }
  
  const newOTP = await storeOTP(otpGenerationData)
  
  // Send new OTP
  await sendOTPEmail(email, newOTP, existingOTPData.name)
}