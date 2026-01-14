import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { supabase, demoMode } from '../api/supabase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (demoMode) {
      setLoading(false)
      return
    }

    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const value = useMemo(
    () => ({
      user,
      loading,
      login: async (email, password) => {
        if (demoMode) {
          // Demo mode - create fake user
          setUser({ id: 'demo-user', email })
          return { user: { id: 'demo-user', email } }
        }
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })
        if (error) throw error
        return data
      },
      signup: async (email, password, displayName, role = 'student') => {
        if (demoMode) {
          // Demo mode - create fake user
          const fakeUser = { id: 'demo-user', email, user_metadata: { display_name: displayName, role } }
          setUser(fakeUser)
          return { user: fakeUser }
        }
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              display_name: displayName,
              role: role,
            },
          },
        })
        if (error) throw error
        
        // If user signed up as student, create student record
        if (role === 'student' && data.user) {
          try {
            await supabase.from('students').insert({
              display_name: displayName,
              email: email,
              dept: '',
              course: '',
              year: '',
            })
          } catch (studentError) {
            // eslint-disable-next-line no-console
            console.warn('Failed to create student record:', studentError)
            // Don't fail signup if student record creation fails
          }
        }
        
        return data
      },
      logout: async () => {
        if (demoMode) {
          setUser(null)
          return
        }
        await supabase.auth.signOut()
      },
    }),
    [user, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return ctx
}
