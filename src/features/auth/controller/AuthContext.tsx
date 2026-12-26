import {
  createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode,
} from 'react'
import { API_ERROR_MESSAGES, STORAGE_KEYS } from '../../../constants'
import {
  authApi, getStoredJson, getStoredToken, setStoredJson, setStoredToken, setUnauthorizedHandler,
} from '../../../shared/api'
import type {
  AuthResponse, AuthUser, GoogleLoginPayload, LoginPayload, SignupPayload, UserRole,
} from '../../../shared/types'
import { queryClient } from '../../../shared/query'
import { useTranscriptionSessionStore } from '../../../shared/state'
import { mergeAuthUser } from '../model/auth.model'

interface AuthContextValue {
  token: string | null
  user: AuthUser | null
  role: UserRole | string | null
  isAuthenticated: boolean
  isPatientRole: boolean
  verificationRequired: boolean
  isAuthModalOpen: boolean
  openAuthModal: () => void
  closeAuthModal: () => void
  login: (payload: LoginPayload, fallbackRole?: UserRole) => Promise<AuthResponse>
  signup: (payload: SignupPayload) => Promise<AuthResponse>
  googleLogin: (payload: GoogleLoginPayload, fallbackRole?: UserRole) => Promise<AuthResponse>
  markEmailVerified: () => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => getStoredToken())
  const [user, setUser] = useState<AuthUser | null>(() => {
    const existing = getStoredToken()
    const stored = getStoredJson<AuthUser>(STORAGE_KEYS.user)
    if (!existing && !stored) return null
    return mergeAuthUser(existing ?? undefined, stored ?? undefined)
  })
  const [verificationRequired, setVerificationRequired] = useState(false)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const applyAuth = useCallback((res: AuthResponse, fallback?: Partial<AuthUser>) => {
    const merged = mergeAuthUser(res.token, res.user, fallback)
    setStoredToken(res.token ?? null)
    setStoredJson(STORAGE_KEYS.user, merged)
    setToken(res.token ?? null)
    setUser(merged)
    const needsVerify =
      Boolean(res.verificationRequired) ||
      (merged.role?.toLowerCase() === 'patient' && merged.isEmailVerified === false)
    setVerificationRequired(needsVerify)
  }, [])

  const markEmailVerified = useCallback(() => {
    setVerificationRequired(false)
    setUser((prev) => {
      if (!prev) return prev
      const next = { ...prev, isEmailVerified: true, emailVerified: true }
      setStoredJson(STORAGE_KEYS.user, next)
      return next
    })
  }, [])

  const logout = useCallback(() => {
    setStoredToken(null)
    setStoredJson(STORAGE_KEYS.user, null)
    setToken(null)
    setUser(null)
    setVerificationRequired(false)
    setIsAuthModalOpen(false)
    queryClient.clear()
    useTranscriptionSessionStore.getState().reset()
  }, [])

  useEffect(() => {
    setUnauthorizedHandler(logout)
    return () => setUnauthorizedHandler(null)
  }, [logout])

  const login = useCallback(async (payload: LoginPayload, fallbackRole?: UserRole) => {
    const res = await authApi.login(payload)
    applyAuth(res, { email: payload.email, role: fallbackRole })
    return res
  }, [applyAuth])

  const signup = useCallback(async (payload: SignupPayload) => {
    const res = await authApi.signup(payload)
    applyAuth(res, { name: payload.name, email: payload.email, role: payload.role })
    return res
  }, [applyAuth])

  const googleLogin = useCallback(async (payload: GoogleLoginPayload, fallbackRole?: UserRole) => {
    const res = await authApi.googleLogin(payload)
    applyAuth(res, { role: fallbackRole })
    return res
  }, [applyAuth])

  const role = user?.role ?? null
  const isPatientRole = (role || '').toLowerCase() === 'patient'

  const value = useMemo<AuthContextValue>(
    () => ({
      token, user, role, isAuthenticated: Boolean(token || user),
      isPatientRole, verificationRequired, isAuthModalOpen,
      openAuthModal: () => setIsAuthModalOpen(true),
      closeAuthModal: () => setIsAuthModalOpen(false),
      login, signup, googleLogin, markEmailVerified, logout,
    }),
    [token, user, role, isPatientRole, verificationRequired, isAuthModalOpen,
     login, signup, googleLogin, markEmailVerified, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error(API_ERROR_MESSAGES.authContextMissing)
  return ctx
}
