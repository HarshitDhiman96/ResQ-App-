// Firebase configuration
import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  // Replace these with your actual Firebase config values
  apiKey: "AIzaSyB--TWUfBhtK6JJuyNooe1t3NN9LZwisM4",
  authDomain: "resqmate-907e7.firebaseapp.com",
  projectId: "resqmate-907e7",
  storageBucket: "resqmate-907e7.firebasestorage.app",
  messagingSenderId: "587665715240",
  appId: "1:587665715240:web:966281a1a705b5864b851d",
  measurementId: "G-XJT0QWQH2T"
}

// Debug: Log Firebase config status
console.log('Firebase Config Status:', {
  hasApiKey: !!firebaseConfig.apiKey,
  hasAuthDomain: !!firebaseConfig.authDomain,
  hasProjectId: !!firebaseConfig.projectId,
  authDomain: firebaseConfig.authDomain
})

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firebase Auth
export const auth = getAuth(app)

// Enable proper auth persistence for session management
if (typeof window !== 'undefined') {
  // Set auth persistence immediately on initialization
  import('firebase/auth').then(({ setPersistence, browserLocalPersistence, connectAuthEmulator }) => {
    // Use local persistence to maintain auth state across sessions
    setPersistence(auth, browserLocalPersistence).then(() => {
      console.log('Firebase auth persistence enabled successfully')
    }).catch((error) => {
      console.warn('Failed to set auth persistence:', error)
    })
    
    // Pre-warm the auth state detection
    auth.onAuthStateChanged(() => {}, () => {})
  })
}

// Initialize Google Auth Provider
export const googleProvider = new GoogleAuthProvider()
googleProvider.setCustomParameters({
  prompt: 'select_account', // Always show account selection
  hd: '*' // Allow any domain
})

// Add scopes for better user data access
googleProvider.addScope('profile')
googleProvider.addScope('email')

// Initialize Firestore
export const db = getFirestore(app)

export default app