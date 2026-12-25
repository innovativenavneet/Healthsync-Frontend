import { useEffect, useState, type FormEvent } from 'react'
import { CHAT_TEXT } from '../../../constants'
import { mailApi } from '../../../shared/api'
import type { MailPatient } from '../../../shared/types'

export function useEmailController(
  enabled: boolean,
  initialPatientId?: string | null,
  onSent?: (message: string) => void,
  onSuccessClose?: () => void,
) {
  const [patients, setPatients] = useState<MailPatient[]>([])
  const [patientId, setPatientId] = useState(initialPatientId || '')
  const [subject, setSubject] = useState<string>(CHAT_TEXT.defaultSubject)
  const [message, setMessage] = useState('')
  const [loadingPatients, setLoadingPatients] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!enabled) return
    let active = true
    setLoadingPatients(true)
    setError(null)
    if (initialPatientId) setPatientId(initialPatientId)

    mailApi
      .getPatients()
      .then((res) => {
        if (!active) return
        const list = res.patients || []
        setPatients(list)
        if (!initialPatientId && list.length > 0) setPatientId(list[0]._id)
      })
      .catch((err) => {
        if (!active) return
        setError(
          err instanceof Error ? err.message : CHAT_TEXT.loadMailPatientsError,
        )
      })
      .finally(() => {
        if (active) setLoadingPatients(false)
      })

    return () => {
      active = false
    }
  }, [enabled, initialPatientId])

  const selectedPatient = patients.find((p) => p._id === patientId) || null

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!patientId) {
      setError(CHAT_TEXT.selectPatientError)
      return
    }
    setSending(true)
    setError(null)
    try {
      await mailApi.send({
        patientId,
        subject: subject.trim(),
        text: message.trim(),
      })
      setMessage('')
      onSent?.(CHAT_TEXT.emailSentNotice)
      onSuccessClose?.()
    } catch (err) {
      setError(err instanceof Error ? err.message : CHAT_TEXT.sendEmailError)
    } finally {
      setSending(false)
    }
  }

  return {
    patients,
    selectedPatient,
    patientId,
    subject,
    message,
    loadingPatients,
    sending,
    error,
    setPatientId,
    setSubject,
    setMessage,
    handleSubmit,
  }
}
