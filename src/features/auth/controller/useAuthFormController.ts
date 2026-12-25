import { useState, type FormEvent } from 'react'
import { AUTH_TEXT, PASTED_AUTH_TEXT } from '../../../constants'
import { healthApi } from '../../../shared/api'
import type { HealthCheckResponse, UserRole } from '../../../shared/types'
import type { AuthTab } from '../model/auth.model'
import { useAuth } from './AuthContext'

export function useAuthFormController(
  onAuthenticated?: (message: string) => void,
  onSuccessClose?: () => void,
) {
  const { login, signup, googleLogin } = useAuth()
  const [tab, setTab] = useState<AuthTab>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<UserRole>('doctor')
  const [googleToken, setGoogleToken] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [healthResult, setHealthResult] = useState<HealthCheckResponse | null>(null)
  const [healthError, setHealthError] = useState<string | null>(null)
  const [checkingHealth, setCheckingHealth] = useState(false)

  const handleTabChange = (nextTab: AuthTab) => {
    setTab(nextTab)
    setError(null)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      if (tab === 'login') {
        await login({ email: email.trim(), password })
        onAuthenticated?.(AUTH_TEXT.signedInSuccess)
      } else if (tab === 'signup') {
        await signup({ name: name.trim(), email: email.trim(), password, role })
        onAuthenticated?.(AUTH_TEXT.signedUpSuccess)
      } else {
        await googleLogin({ token: googleToken.trim() })
        onAuthenticated?.(AUTH_TEXT.googleSignedInSuccess)
      }
      onSuccessClose?.()
    } catch (err) {
      setError(err instanceof Error ? err.message : AUTH_TEXT.authFailedFallback)
    } finally {
      setSubmitting(false)
    }
  }

  const handleGoogleCredential = async (credential: string) => {
    const idToken = credential.trim()
    if (!idToken) {
      setError(PASTED_AUTH_TEXT.googleNoCredential)
      return
    }
    console.log('[Auth] Google ID token received:', idToken)
    setError(null)
    setSubmitting(true)
    try {
      await googleLogin({ token: idToken, role }, role)
      onAuthenticated?.(AUTH_TEXT.googleSignedInSuccess)
      onSuccessClose?.()
    } catch (err) {
      setError(err instanceof Error ? err.message : AUTH_TEXT.authFailedFallback)
    } finally {
      setSubmitting(false)
    }
  }

  const handleCheckHealth = async () => {
    setCheckingHealth(true)
    setHealthError(null)
    setHealthResult(null)
    try {
      setHealthResult(await healthApi.check())
    } catch (err) {
      setHealthError(
        err instanceof Error ? err.message : AUTH_TEXT.healthCheckFailedFallback,
      )
    } finally {
      setCheckingHealth(false)
    }
  }

  return {
    tab,
    name,
    email,
    password,
    role,
    googleToken,
    submitting,
    error,
    healthResult,
    healthError,
    checkingHealth,
    setName,
    setEmail,
    setPassword,
    setRole,
    setGoogleToken,
    handleTabChange,
    handleSubmit,
    handleGoogleCredential,
    setError,
    handleCheckHealth,
  }
}
