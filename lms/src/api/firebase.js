import { initializeApp, getApps } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const demoMode = !import.meta.env.VITE_FIREBASE_API_KEY

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'demo-key',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'demo.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'demo-project',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'demo.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '000000000000',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:000000000000:web:demo',
}

if (demoMode) {
  // eslint-disable-next-line no-console
  console.warn('Firebase config missing. Running in demo mode with static data.')
}

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)

// Try to initialize Storage, but handle gracefully if it fails (e.g., billing not enabled)
let storage = null
let storageAvailable = false
try {
  storage = getStorage(app)
  storageAvailable = true
} catch (error) {
  // eslint-disable-next-line no-console
  console.warn('Firebase Storage not available. PDF uploads will be disabled.', error.message)
}

export { storage, storageAvailable, demoMode }

