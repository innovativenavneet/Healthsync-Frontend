import { useCallback, useEffect, useState } from 'react'
import { AUTH_TEXT, TOAST_DURATION_MS } from '../../../constants'
import { healthApi, patientsApi, transcribeApi } from '../../../shared/api'
import type { HealthCheckResponse, PatientRecord } from '../../../shared/types'

export function useDashboardController() {
  const [patients, setPatients] = useState<PatientRecord[]>([])
  const [transcriptionsCount, setTranscriptionsCount] = useState(0)
  const [pendingCount, setPendingCount] = useState(0)
  const [health, setHealth] = useState<HealthCheckResponse | null>(null)
  const [healthError, setHealthError] = useState<string | null>(null)
  const [checkingHealth, setCheckingHealth] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)

  const showNotice = useCallback((message: string) => {
    setNotice(message)
    window.setTimeout(
      () => setNotice((curr) => (curr === message ? null : curr)),
      TOAST_DURATION_MS,
    )
  }, [])

  const refreshData = useCallback(async () => {
    try {
      const [patientsRes, transcribeRes] = await Promise.all([
        patientsApi.getAll(),
        transcribeApi.getAll(),
      ])
      setPatients(patientsRes.patients || [])
      const list = transcribeRes.transcriptions || []
      setTranscriptionsCount(list.length)
      setPendingCount(
        list.filter((i) => (i.status || '').toLowerCase() !== 'completed').length,
      )
    } catch (err) {
      showNotice(err instanceof Error ? err.message : AUTH_TEXT.healthCheckFailedFallback)
    }
  }, [showNotice])

  useEffect(() => {
    void refreshData()
  }, [refreshData])

  const checkHealth = useCallback(async () => {
    setCheckingHealth(true)
    setHealthError(null)
    try {
      setHealth(await healthApi.check())
    } catch (err) {
      setHealthError(
        err instanceof Error ? err.message : AUTH_TEXT.healthCheckFailedFallback,
      )
    } finally {
      setCheckingHealth(false)
    }
  }, [])

  return {
    patients,
    transcriptionsCount,
    pendingCount,
    health,
    healthError,
    checkingHealth,
    notice,
    showNotice,
    refreshData,
    checkHealth,
  }
}
