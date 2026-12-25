import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { API_ERROR_MESSAGES, STORAGE_KEYS } from '../../../constants'
import {
  authApi,
  getStoredJson,
  getStoredToken,
  setStoredJson,
  setStoredToken,
  setUnauthorizedHandler,
} from '../../../shared/api'
import type {
  AuthUser,
  GoogleLoginPayload,
  LoginPayload,
  SignupPayload,
  UserRole,
} from '../../../shared/types'
import { mergeAuthUser } from '../model/auth.model'

interface AuthContextValue {
  token: string | null
  user: AuthUser | null
  role: UserRole | string | null
  isAuthenticated: boolean
  isPatientRole: boolean
  isAuthModalOpen: boolean
  openAuthModal: () => void
  closeAuthModal: () => void
  login: (payload: LoginPayload, fallbackRole?: UserRole) => Promise<void>
  signup: (payload: SignupPayload) => Promise<void>
  googleLogin: (payload: GoogleLoginPayload, fallbackRole?: UserRole) => Promise<void>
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
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const applyAuth = useCallback(
    (newToken: string | undefined, apiUser?: AuthUser, fallback?: Partial<AuthUser>) => {
      const merged = mergeAuthUser(newToken, apiUser, fallback)
      if (newToken) {
        console.log('[Auth] Token generated:', newToken)
      } else {
        console.log('[Auth] No token in response body (using HttpOnly cookie session)')
      }
      setStoredToken(newToken ?? null)
      setStoredJson(STORAGE_KEYS.user, merged)
      setToken(newToken ?? null)
      setUser(merged)
    },
    [],
  )

  const logout = useCallback(() => {
    setStoredToken(null)
    setStoredJson(STORAGE_KEYS.user, null)
    setToken(null)
    setUser(null)
    setIsAuthModalOpen(false)
  }, [])

  useEffect(() => {
    setUnauthorizedHandler(logout)
    return () => setUnauthorizedHandler(null)
  }, [logout])

  const login = useCallback(
    async (payload: LoginPayload, fallbackRole?: UserRole) => {
      const res = await authApi.login(payload)
      applyAuth(res.token, res.user, { email: payload.email, role: fallbackRole })
    },
    [applyAuth],
  )

  const signup = useCallback(
    async (payload: SignupPayload) => {
      const res = await authApi.signup(payload)
      applyAuth(res.token, res.user, {
        name: payload.name,
        email: payload.email,
        role: payload.role,
      })
    },
    [applyAuth],
  )

  const googleLogin = useCallback(
    async (payload: GoogleLoginPayload, fallbackRole?: UserRole) => {
      const res = await authApi.googleLogin(payload)
      applyAuth(res.token, res.user, { role: fallbackRole })
    },
    [applyAuth],
  )

  const role = user?.role ?? null
  const isPatientRole = (role || '').toLowerCase() === 'patient'

  const value = useMemo<AuthContextValue>(
    () => ({
      token,
      user,
      role,
      isAuthenticated: Boolean(token || user),
      isPatientRole,
      isAuthModalOpen,
      openAuthModal: () => setIsAuthModalOpen(true),
      closeAuthModal: () => setIsAuthModalOpen(false),
      login,
      signup,
      googleLogin,
      logout,
    }),
    [token, user, role, isPatientRole, isAuthModalOpen, login, signup, googleLogin, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error(API_ERROR_MESSAGES.authContextMissing)
  return ctx
}
