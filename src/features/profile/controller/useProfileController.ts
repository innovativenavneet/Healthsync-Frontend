import { useState } from 'react'
import { PROFILE_TEXT } from '../../../constants'
import { authApi } from '../../../shared/api'
import { useAuth } from '../../auth'
import { useMyPatientRecordController } from '../../patient'

export function useProfileController() {
  const auth = useAuth()
  const myRecord = useMyPatientRecordController(auth.isPatientRole)
  const [resending, setResending] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleResendVerification = async () => {
    setResending(true)
    setError(null)
    setNotice(null)
    try {
      const res = await authApi.resendVerification()
      setNotice(res.message || PROFILE_TEXT.resendSuccess)
    } catch (err) {
      setError(err instanceof Error ? err.message : PROFILE_TEXT.resendError)
    } finally {
      setResending(false)
    }
  }

  return {
    auth,
    myRecord,
    resending,
    notice,
    error,
    setNotice,
    handleResendVerification,
  }
}
