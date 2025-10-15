"use client"

import { create } from "zustand"
import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser
} from "firebase/auth"
import { doc, setDoc, getDoc } from "firebase/firestore"
import { auth, db, googleProvider } from "@/lib/firebase"
import { useEffect } from "react"
import type { User, AuthState, LoginCredentials, RegisterData, OTPVerificationData, UserRole } from "@/types/auth"
import { storeOTP, sendOTPEmail, verifyOTP, cleanupOTP } from "@/lib/otp-service"
import { verifyUserRole, getUserRegisteredRole } from "@/lib/role-verification"
import { getAvatarUrl, sanitizeAvatarUrl } from "@/lib/avatar-utils"

interface AuthStore extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>
  loginWithGoogle: () => Promise<void>
  loginWithDemo: (demoUser: any) => Promise<void>
  signupWithGoogle: (selectedRole?: UserRole, additionalData?: { displayName?: string; profilePhoto?: File | null }) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  sendOTPForSignup: (data: RegisterData) => Promise<void>
  sendOTPForGoogleSignup: (data: { email: string; name: string; role: string }) => Promise<void>
  verifyOTPAndCompleteSignup: (otpData: OTPVerificationData) => Promise<void>
  logout: () => Promise<void>
  updateUser: (user: Partial<User>) => void
  initializeAuth: () => void
  clearAuthData: () => void
}

// Mock users for demo purposes (removed for production)
// const mockUsers: User[] = []

const createUserDocument = async (firebaseUser: FirebaseUser, additionalData?: Partial<User>) => {
  if (!firebaseUser) return
  
  const userRef = doc(db, 'users', firebaseUser.uid)
  const userSnap = await getDoc(userRef)
  
  if (!userSnap.exists()) {
    const { displayName, email, photoURL } = firebaseUser
    const createdAt = new Date()
    
    try {
      await setDoc(userRef, {
        displayName: additionalData?.name || displayName, // Use provided name or Firebase name
        email,
        photoURL, // Store Google profile picture URL
        createdAt,
        role: additionalData?.role || 'student', // default role
        registeredRole: additionalData?.registeredRole || additionalData?.role || 'student', // store registered role
        otpVerified: false,
        isEmailVerified: false,
        ...additionalData,
      })
    } catch (error) {
      console.log('Error creating user document:', error)
    }
  } else {
    // Update existing user with Google photo if they signed in with Google
    if (firebaseUser.photoURL) {
      try {
        await setDoc(userRef, {
          photoURL: firebaseUser.photoURL,
          lastSignIn: new Date(),
        }, { merge: true })
      } catch (error) {
        console.log('Error updating user photo:', error)
      }
    }
  }
  
  return userRef
}

const convertFirebaseUserToUser = async (firebaseUser: FirebaseUser): Promise<User> => {
  try {
    console.log('Converting Firebase user:', firebaseUser.uid)
    console.log('Firebase user photoURL:', firebaseUser.photoURL)
    
    const userRef = doc(db, 'users', firebaseUser.uid)
    const userSnap = await getDoc(userRef)
    
    if (userSnap.exists()) {
      console.log('User document exists in Firestore')
      const userData = userSnap.data()
      
      // Prioritize Firebase photoURL for Google users, then stored avatar
      const avatar = sanitizeAvatarUrl(firebaseUser.photoURL) || 
                    sanitizeAvatarUrl(userData.photoURL) || 
                    sanitizeAvatarUrl(userData.avatar)
      
      console.log('Using avatar URL:', avatar)
      
      return {
        id: firebaseUser.uid,
        email: firebaseUser.email || '',
        name: userData.displayName || firebaseUser.displayName || '',
        role: userData.role || 'student',
        registeredRole: userData.registeredRole || userData.role || 'student',
        institutionId: userData.institutionId,
        institutionName: userData.institutionName,
        region: userData.region,
        avatar: avatar || undefined,
      }
    }
    
    console.log('Creating fallback user data')
    const avatar = sanitizeAvatarUrl(firebaseUser.photoURL)
    console.log('Using fallback avatar URL:', avatar)
    
    // Fallback user data for new users
    return {
      id: firebaseUser.uid,
      email: firebaseUser.email || '',
      name: firebaseUser.displayName || '',
      role: 'student',
      registeredRole: 'student',
      avatar: avatar || undefined,
    }
  } catch (error) {
    console.error('Error converting Firebase user:', error)
    // Return minimal user data if Firestore fails
    return {
      id: firebaseUser.uid,
      email: firebaseUser.email || '',
      name: firebaseUser.displayName || 'User',
      role: 'student',
      registeredRole: 'student',
      avatar: sanitizeAvatarUrl(firebaseUser.photoURL) || undefined,
    }
  }
}

export const useAuth = create<AuthStore>()(
  (set, get) => ({
    user: null,
    isLoading: true, // Start with loading state
    isAuthenticated: false,

      initializeAuth: () => {
        console.log('Initializing Firebase auth state listener')
        
        // Set initial loading state
        set({ isLoading: true })
        
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
          console.log('Auth state changed:', firebaseUser ? 'User signed in' : 'User signed out')
          
          if (firebaseUser) {
            try {
              // Convert Firebase user to app user
              const user = await convertFirebaseUserToUser(firebaseUser)
              console.log('Setting authenticated user:', user)
              
              set({
                user,
                isAuthenticated: true,
                isLoading: false,
              })
            } catch (error) {
              console.error('Error processing authenticated user:', error)
              set({
                user: null,
                isAuthenticated: false,
                isLoading: false,
              })
            }
          } else {
            console.log('No authenticated user, clearing state')
            set({
              user: null,
              isAuthenticated: false,
              isLoading: false,
            })
          }
        })
        
        // Set a fallback timeout to prevent indefinite loading
        const fallbackTimeout = setTimeout(() => {
          const currentState = get()
          if (currentState.isLoading) {
            console.log('Auth initialization timeout, setting loading to false')
            set({ isLoading: false })
          }
        }, 3000) // 3 second timeout
        
        return () => {
          clearTimeout(fallbackTimeout)
          unsubscribe()
        }
      },

      login: async (credentials: LoginCredentials) => {
        set({ isLoading: true })

        // Pre-flight network connectivity check
        if (typeof navigator !== 'undefined' && !navigator.onLine) {
          set({ isLoading: false })
          throw new Error("No internet connection. Please check your network and try again.")
        }

        try {
          console.log('MANUAL LOGIN: Attempting Firebase login...', { email: credentials.email, role: credentials.role })
          
          // Firebase authentication only
          const userCredential = await signInWithEmailAndPassword(
            auth,
            credentials.email,
            credentials.password
          )
          
          console.log('MANUAL LOGIN: Firebase login successful:', userCredential.user.uid)
          
          // Verify user role before allowing login
          const roleVerification = await verifyUserRole(userCredential.user.uid, credentials.role)
          
          if (!roleVerification.isValid) {
            // Sign out the user since role verification failed
            await signOut(auth)
            set({ isLoading: false })
            throw new Error(roleVerification.message || "Role verification failed")
          }
          
          // Auth state listener will handle setting the user state
          // Just set loading to false - don't manually set auth state
          set({ isLoading: false })
        } catch (error: any) {
          console.error('MANUAL LOGIN: Firebase login failed:', error)
          set({ isLoading: false })
          
          // Comprehensive error handling
          if (error.code === 'auth/network-request-failed') {
            throw new Error("Network error. Please check your internet connection and try again.")
          } else if (error.code === 'auth/user-not-found') {
            throw new Error("No account found with this email address. Please sign up first.")
          } else if (error.code === 'auth/wrong-password') {
            throw new Error("Incorrect password. Please try again.")
          } else if (error.code === 'auth/invalid-email') {
            throw new Error("Invalid email address format.")
          } else if (error.code === 'auth/user-disabled') {
            throw new Error("This account has been disabled. Please contact support.")
          } else if (error.code === 'auth/too-many-requests') {
            throw new Error("Too many failed attempts. Please try again later.")
          } else if (error.code === 'auth/invalid-credential') {
            throw new Error("Invalid email or password. Please check your credentials.")
          } else {
            throw new Error(error.message || "Login failed. Please try again.")
          }
        }
      },

      loginWithDemo: async (demoUser: any) => {
        set({ isLoading: true })

        try {
          console.log('Demo Login: Starting demo authentication...', demoUser.name)
          
          // Convert demo user to app user format
          const user: User = {
            id: demoUser.id,
            email: demoUser.email,
            name: demoUser.name,
            role: demoUser.role,
            registeredRole: demoUser.role,
            avatar: demoUser.avatar,
            institutionName: demoUser.institutionName,
            region: demoUser.region,
          }
          
          // Set authenticated state
          set({
            user,
            isAuthenticated: true,
            isLoading: false,
          })
          
          console.log('Demo Login: Authentication successful for', user.name)
        } catch (error: any) {
          console.error('Demo Login: Failed:', error)
          set({ isLoading: false })
          throw new Error(error.message || "Demo login failed. Please try again.")
        }
      },

      loginWithGoogle: async () => {
        set({ isLoading: true })

        // Pre-flight network connectivity check (memory requirement)
        if (typeof navigator !== 'undefined' && !navigator.onLine) {
          set({ isLoading: false })
          throw new Error("No internet connection. Please check your network and try again.")
        }

        try {
          console.log('Attempting Google Sign-In with popup...')
          console.log('Auth instance:', auth)
          console.log('Google Provider:', googleProvider)
          console.log('Network status:', navigator?.onLine ? 'Online' : 'Offline')
          
          // Force account selection by signing out first
          try {
            await signOut(auth)
            console.log('Cleared existing auth session')
          } catch (e) {
            console.log('No existing session to clear')
          }
          
          // Try Google Sign-In with forced account selection
          const result = await signInWithPopup(auth, googleProvider)
          console.log('Google Sign-In result:', result)
          
          // Check if user already exists in Firestore
          const userRef = doc(db, 'users', result.user.uid)
          const userSnap = await getDoc(userRef)
          
          if (!userSnap.exists()) {
            // New user - sign them out and redirect to signup
            await signOut(auth)
            set({ isLoading: false })
            throw new Error("Account not found. Please sign up first to create your account with the correct role.")
          }
          
          // Existing user - update last sign-in time
          await setDoc(userRef, {
            photoURL: result.user.photoURL,
            lastSignIn: new Date(),
          }, { merge: true })
          
          // Auth state listener will handle setting the user state
          // Just set loading to false - don't manually set auth state
          set({ isLoading: false })
        } catch (error: any) {
          console.error('Google sign-in failed:', error)
          console.error('Error code:', error.code)
          console.error('Error message:', error.message)
          console.error('Network status:', navigator?.onLine ? 'Online' : 'Offline')
          set({ isLoading: false })
          
          // Comprehensive error handling (memory requirement)
          if (error.code === 'auth/network-request-failed') {
            throw new Error("Network error. Please check your internet connection and try again.")
          } else if (error.code === 'auth/popup-closed-by-user') {
            throw new Error("Sign-in was cancelled by user")
          } else if (error.code === 'auth/popup-blocked') {
            throw new Error("Popup was blocked by browser. Please allow popups and try again.")
          } else if (error.code === 'auth/invalid-api-key') {
            throw new Error("Firebase configuration error. Please check API key.")
          } else if (error.code === 'auth/operation-not-allowed') {
            throw new Error("Google Sign-In is not enabled. Please enable it in Firebase Console.")
          } else if (error.code === 'auth/unauthorized-domain') {
            throw new Error("This domain is not authorized for Google Sign-In.")
          } else if (error.code === 'auth/cancelled-popup-request') {
            throw new Error("Multiple popup requests detected. Please try again.")
          } else if (error.code === 'auth/internal-error') {
            throw new Error("Internal authentication error. Please try again.")
          } else if (error.message.includes('offline')) {
            throw new Error("You appear to be offline. Please check your connection.")
          } else {
            throw new Error(error.message || "Google sign-in failed. Please try again.")
          }
        }
      },

      signupWithGoogle: async (selectedRole?: UserRole, additionalData?: { displayName?: string; profilePhoto?: File | null }) => {
        set({ isLoading: true })

        try {
          // Try Google Sign-In
          const result = await signInWithPopup(auth, googleProvider)
          
          // Create user document with the selected role and additional data
          const userData: Partial<User> = {
            role: selectedRole || 'student',
            registeredRole: selectedRole || 'student',
          }
          
          // Add display name if provided
          if (additionalData?.displayName) {
            userData.name = additionalData.displayName
          }
          
          // TODO: Handle profile photo upload to Firebase Storage if needed
          // For now, we'll use the Google profile photo
          
          await createUserDocument(result.user, userData)
          
          // Sign out after creating account so they need to sign in again
          await signOut(auth)
          
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
          })
        } catch (error: any) {
          console.error('Google signup failed:', error)
          set({ isLoading: false })
          throw new Error(error.message || "Google signup failed. Please try again.")
        }
      },

      register: async (data: RegisterData) => {
        set({ isLoading: true })

        try {
          // Firebase registration only
          const userCredential = await createUserWithEmailAndPassword(
            auth,
            data.email,
            data.password
          )
          
          // Create user document in Firestore
          await createUserDocument(userCredential.user, {
            name: data.name,
            role: data.role,
            registeredRole: data.role,
            institutionName: data.institutionName,
            region: data.region,
          })
          
          // Sign out the user after registration so they need to sign in again
          await signOut(auth)
          
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
          })
        } catch (error: any) {
          console.error('Firebase registration failed:', error)
          set({ isLoading: false })
          
          // Provide specific error messages
          if (error.code === 'auth/email-already-in-use') {
            throw new Error("An account with this email already exists")
          } else if (error.code === 'auth/weak-password') {
            throw new Error("Password should be at least 6 characters")
          } else if (error.code === 'auth/invalid-email') {
            throw new Error("Invalid email address")
          } else {
            throw new Error(error.message || "Registration failed. Please try again.")
          }
        }
      },

      sendOTPForSignup: async (data: RegisterData) => {
        set({ isLoading: true })
        
        try {
          // Generate and store OTP
          const otp = await storeOTP({
            email: data.email,
            name: data.name,
            role: data.role
          })
          
          // Send OTP via email
          await sendOTPEmail(data.email, otp, data.name)
          
          set({ isLoading: false })
        } catch (error: any) {
          console.error('Failed to send OTP:', error)
          set({ isLoading: false })
          throw new Error(error.message || "Failed to send verification code. Please try again.")
        }
      },

      sendOTPForGoogleSignup: async (data: { email: string; name: string; role: string }) => {
        set({ isLoading: true })
        
        try {
          // Generate and store OTP for Google signup
          const otp = await storeOTP({
            email: data.email,
            name: data.name,
            role: data.role as any
          })
          
          // Send OTP via email
          await sendOTPEmail(data.email, otp, data.name)
          
          set({ isLoading: false })
        } catch (error: any) {
          console.error('Failed to send OTP for Google signup:', error)
          set({ isLoading: false })
          throw new Error(error.message || "Failed to send verification code. Please try again.")
        }
      },

      verifyOTPAndCompleteSignup: async (otpData: OTPVerificationData) => {
        set({ isLoading: true })
        
        try {
          // Verify OTP
          await verifyOTP(otpData)
          
          // Get the stored OTP data to retrieve user details
          const { getOTPData } = await import('@/lib/otp-service')
          const storedData = await getOTPData(otpData.email)
          
          if (!storedData) {
            throw new Error("OTP session not found")
          }
          
          // Create Firebase user if this is email/password signup
          let userCredential
          if (otpData.userId) {
            // Google signup - user already exists in Firebase Auth
            // Update user document with verified status
            const userRef = doc(db, 'users', otpData.userId)
            await setDoc(userRef, {
              otpVerified: true,
              isEmailVerified: true,
              registeredRole: storedData.role,
              role: storedData.role
            }, { merge: true })
          } else {
            // Email/password signup - need to create Firebase user
            // This would require password, so we'll handle this in the UI flow
            throw new Error("Email/password signup should be handled through register method")
          }
          
          // Clean up OTP
          await cleanupOTP(otpData.email)
          
          set({ isLoading: false })
        } catch (error: any) {
          console.error('Failed to verify OTP and complete signup:', error)
          set({ isLoading: false })
          throw new Error(error.message || "Failed to complete signup. Please try again.")
        }
      },

      logout: async () => {
        console.log('Logging out user...')
        try {
          await signOut(auth)
          console.log('Firebase signout successful')
        } catch (error) {
          console.error('Firebase signout failed:', error)
        }
        
        // Clear any persisted auth data
        if (typeof window !== 'undefined') {
          localStorage.removeItem('auth-storage')
        }
        
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        })
      },

      updateUser: (userData: Partial<User>) => {
        const { user } = get()
        if (user) {
          set({ user: { ...user, ...userData } })
        }
      },

      clearAuthData: () => {
        console.log('Clearing authentication data...')
        
        // Sign out from Firebase
        signOut(auth).catch(() => {})
        
        // Clear auth state
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        })
        
        console.log('Auth data cleared')
      },
    }),
  )

// REMOVED: useAuthInit hook completely disabled to prevent any auth initialization
// Authentication is now 100% manual only - no automatic state detection
