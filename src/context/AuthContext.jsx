import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabase.js'

const GUEST_KEY = 'resumeai_guest_mode'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [guestMode, setGuestMode] = useState(
    () => localStorage.getItem(GUEST_KEY) === 'true',
  )
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      if (data.session) {
        localStorage.removeItem(GUEST_KEY)
        setGuestMode(false)
      }
      setLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      if (nextSession) {
        localStorage.removeItem(GUEST_KEY)
        setGuestMode(false)
      }
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const continueAsGuest = useCallback(() => {
    localStorage.setItem(GUEST_KEY, 'true')
    setGuestMode(true)
  }, [])

  const exitGuestMode = useCallback(() => {
    localStorage.removeItem(GUEST_KEY)
    setGuestMode(false)
  }, [])

  const signOut = useCallback(async () => {
    await supabase.auth.signOut()
    exitGuestMode()
  }, [exitGuestMode])

  const value = useMemo(() => {
    const isAuthenticated = Boolean(session)
    const isGuest = guestMode && !isAuthenticated
    const canUseAnalyzer = isAuthenticated || isGuest

    return {
      session,
      user: session?.user ?? null,
      loading,
      isAuthenticated,
      isGuest,
      canUseAnalyzer,
      continueAsGuest,
      exitGuestMode,
      signOut,
    }
  }, [session, guestMode, loading, continueAsGuest, exitGuestMode, signOut])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
