import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { VERIFICATION_TEXT } from '../../../constants'
import { authApi } from '../../../shared/api'
import { useAuth } from './AuthContext'

export function useVerifyEmailController() {
  const [params] = useSearchParams()
  const { isAuthenticated, isPatientRole, markEmailVerified } = useAuth()
  const [token, setToken] = useState(() => params.get('token') || '')
  const [submitting, setSubmitting] = useState(false)
  const [resending, setResending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const handleVerify = async (e: FormEvent) => {
    e.preventDefault()
    if (!token.trim()) {
      setError(VERIFICATION_TEXT.errorFallback)
      return
    }
    setSubmitting(true)
    setError(null)
    setSuccess(null)
    try {
      const res = await authApi.verifyEmail({ token: token.trim() })
      markEmailVerified()
      setSuccess(res.message || VERIFICATION_TEXT.successMessage)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : VERIFICATION_TEXT.errorFallback,
      )
    } finally {
      setSubmitting(false)
    }
  }

  const handleResend = async () => {
    setResending(true)
    setError(null)
    setSuccess(null)
    try {
      const res = await authApi.resendVerification()
      setSuccess(res.message || VERIFICATION_TEXT.resendSuccess)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : VERIFICATION_TEXT.resendError,
      )
    } finally {
      setResending(false)
    }
  }

  return {
    token,
    submitting,
    resending,
    error,
    success,
    canResend: isAuthenticated && isPatientRole,
    setToken,
    handleVerify,
    handleResend,
  }
}
