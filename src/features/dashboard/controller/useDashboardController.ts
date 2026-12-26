import { useCallback, useEffect, useState } from 'react'
import { APPOINTMENT_TEXT, AUTH_TEXT, TOAST_DURATION_MS } from '../../../constants'
import {
  consultationsApi,
  healthApi,
  patientsApi,
  subscribePatientCheckIn,
  transcribeApi,
} from '../../../shared/api'
import type {
  ConsultationRecord,
  HealthCheckResponse,
  PatientRecord,
} from '../../../shared/types'
import { isConsultationCompleted } from '../../consultation'

export function useDashboardController() {
  const [patients, setPatients] = useState<PatientRecord[]>([])
  const [consultations, setConsultations] = useState<ConsultationRecord[]>([])
  const [transcriptionsCount, setTranscriptionsCount] = useState(0)
  const [health, setHealth] = useState<HealthCheckResponse | null>(null)
  const [healthError, setHealthError] = useState<string | null>(null)
  const [checkingHealth, setCheckingHealth] = useState(false)
  const [loading, setLoading] = useState(true)
  const [notice, setNotice] = useState<string | null>(null)

  const showNotice = useCallback((message: string) => {
    setNotice(message)
    window.setTimeout(
      () => setNotice((curr) => (curr === message ? null : curr)),
      TOAST_DURATION_MS,
    )
  }, [])

  const refreshData = useCallback(async () => {
    setLoading(true)
    try {
      const [patientsRes, transcribeRes, consultRes] = await Promise.all([
        patientsApi.getAll(),
        transcribeApi.getAll(),
        consultationsApi.getAll(),
      ])
      setPatients(patientsRes.patients || [])
      setTranscriptionsCount((transcribeRes.transcriptions || []).length)
      setConsultations(consultRes.consultations || [])
    } catch (err) {
      showNotice(err instanceof Error ? err.message : AUTH_TEXT.healthCheckFailedFallback)
    } finally {
      setLoading(false)
    }
  }, [showNotice])

  useEffect(() => {
    void refreshData()
  }, [refreshData])

  useEffect(() => {
    const sub = subscribePatientCheckIn((event) => {
      showNotice(`${APPOINTMENT_TEXT.checkedInToast} ${event.patient?.name || ''}`)
      void refreshData()
    })
    return () => sub.disconnect()
  }, [refreshData, showNotice])

  const checkHealth = useCallback(async () => {
    setCheckingHealth(true)
    setHealthError(null)
    try {
      setHealth(await healthApi.check())
    } catch (err) {
      setHealthError(err instanceof Error ? err.message : AUTH_TEXT.healthCheckFailedFallback)
    } finally {
      setCheckingHealth(false)
    }
  }, [])

  const activeConsultations = consultations.filter((c) => !isConsultationCompleted(c.status))
  const completedConsultations = consultations.filter((c) => isConsultationCompleted(c.status))

  return {
    patients,
    consultations,
    activeCount: activeConsultations.length,
    completedCount: completedConsultations.length,
    transcriptionsCount,
    health,
    healthError,
    checkingHealth,
    loading,
    notice,
    showNotice,
    refreshData,
    checkHealth,
  }
}
