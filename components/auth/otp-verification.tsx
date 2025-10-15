"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, Mail, Clock, CheckCircle } from "lucide-react"
import { verifyOTP, resendOTP, canRequestNewOTP } from "@/lib/otp-service"
import { toast } from "sonner"

interface OTPVerificationProps {
  email: string
  name: string
  onVerificationSuccess: () => void
  onCancel: () => void
  isLoading?: boolean
}

export function OTPVerification({ 
  email, 
  name, 
  onVerificationSuccess, 
  onCancel,
  isLoading = false 
}: OTPVerificationProps) {
  const [otp, setOtp] = useState("")
  const [error, setError] = useState("")
  const [isVerifying, setIsVerifying] = useState(false)
  const [isResending, setIsResending] = useState(false)
  const [countdown, setCountdown] = useState(60)
  const [canResend, setCanResend] = useState(false)

  // Countdown timer for resend button
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    } else {
      setCanResend(true)
    }
  }, [countdown])

  // Check if user can request new OTP
  useEffect(() => {
    const checkResendStatus = async () => {
      try {
        const canRequest = await canRequestNewOTP(email)
        setCanResend(canRequest)
        if (canRequest) {
          setCountdown(0)
        }
      } catch (error) {
        console.error("Error checking resend status:", error)
      }
    }
    
    checkResendStatus()
  }, [email])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!otp || otp.length !== 6) {
      setError("Please enter a valid 6-digit OTP")
      return
    }

    setIsVerifying(true)
    try {
      console.log('🔍 Verifying OTP:', otp, 'for email:', email)
      
      await verifyOTP({ email, otp })
      
      console.log('✅ OTP verification successful!')
      
      toast.success("Email verified successfully! 🎉", {
        description: "You can now access your account.",
      })
      
      onVerificationSuccess()
    } catch (error: any) {
      console.error('❌ OTP verification failed:', error)
      setError(error.message || "Invalid OTP. Please try again.")
      
      // Clear the OTP input on error for better UX
      setOtp("")
    } finally {
      setIsVerifying(false)
    }
  }

  const handleResendOTP = async () => {
    if (!canResend) return

    setIsResending(true)
    setError("")
    
    try {
      await resendOTP(email)
      toast.success("New OTP sent successfully!", {
        description: "Please check your email for the new OTP.",
      })
      setCountdown(60)
      setCanResend(false)
      setOtp("") // Clear current OTP input
    } catch (error: any) {
      console.error("Failed to resend OTP:", error)
      setError(error.message || "Failed to resend OTP. Please try again.")
    } finally {
      setIsResending(false)
    }
  }

  // Format OTP input (auto-format and restrict to numbers)
  const handleOTPChange = (value: string) => {
    const numericValue = value.replace(/\D/g, "").slice(0, 6)
    setOtp(numericValue)
    setError("") // Clear error when user types
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-blue-100 p-3 rounded-full">
            <Mail className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <CardTitle className="text-2xl font-bold text-blue-600">
          Verify Your Email
        </CardTitle>
        <CardDescription className="text-gray-600">
          We've sent a 6-digit code to<br />
          <span className="font-semibold text-gray-800">{email}</span><br />
          <span className="text-sm text-blue-600 font-medium">
            💡 For demo: Check browser console for OTP code
          </span>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="otp" className="text-center block">
              Enter verification code
            </Label>
            <Input
              id="otp"
              type="text"
              value={otp}
              onChange={(e) => handleOTPChange(e.target.value)}
              placeholder="000000"
              className="text-center text-2xl font-mono tracking-wider"
              maxLength={6}
              autoComplete="one-time-code"
              autoFocus
              disabled={isLoading || isVerifying}
            />
            <p className="text-xs text-gray-500 text-center">
              Enter the 6-digit code sent to your email
            </p>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Countdown and resend */}
          <div className="text-center text-sm text-gray-600">
            {!canResend ? (
              <div className="flex items-center justify-center gap-2">
                <Clock className="h-4 w-4" />
                <span>Resend code in {countdown}s</span>
              </div>
            ) : (
              <Button
                type="button"
                variant="link"
                onClick={handleResendOTP}
                disabled={isResending || isLoading}
                className="p-0 h-auto text-blue-600 hover:text-blue-800"
              >
                {isResending ? (
                  <>
                    <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Resend verification code"
                )}
              </Button>
            )}
          </div>

          <div className="space-y-3">
            <Button 
              type="submit" 
              className="w-full" 
              disabled={isLoading || isVerifying || otp.length !== 6}
            >
              {isVerifying ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Verify Email
                </>
              )}
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="w-full"
              disabled={isLoading || isVerifying}
            >
              Cancel
            </Button>
          </div>
        </form>

        {/* Security notice */}
        <div className="mt-6 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-start gap-2">
            <CheckCircle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="text-xs text-blue-700">
              <p className="font-medium">Secure verification</p>
              <p className="mt-1">
                This code expires in 10 minutes and can only be used once.
                Don't share this code with anyone.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}