import { useCallback, useEffect, useState } from 'react'
import { CONSULTATION_TEXT } from '../../../constants'
import {
  consultationsApi,
  patientsApi,
  subscribePatientCheckIn,
} from '../../../shared/api'
import type { ConsultationRecord, PatientCheckedInEvent } from '../../../shared/types'

export function useConsultationsController(
  enabled: boolean,
  onCheckInEvent?: (event: PatientCheckedInEvent) => void,
) {
  const [consultations, setConsultations] = useState<ConsultationRecord[]>([])
  const [loading, setLoading] = useState(false)
  const [checkingInId, setCheckingInId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const loadConsultations = useCallback(async (patientId?: string) => {
    if (!enabled) return
    setLoading(true)
    setError(null)
    try {
      const res = await consultationsApi.getAll(patientId)
      setConsultations(res.consultations || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : CONSULTATION_TEXT.loadSessionError)
    } finally {
      setLoading(false)
    }
  }, [enabled])

  useEffect(() => {
    if (!enabled) return
    void loadConsultations()
  }, [enabled, loadConsultations])

  useEffect(() => {
    if (!enabled) return
    const sub = subscribePatientCheckIn((event) => {
      onCheckInEvent?.(event)
      void loadConsultations()
    })
    return () => sub.disconnect()
  }, [enabled, loadConsultations, onCheckInEvent])

  const checkInPatient = useCallback(async (patientId: string) => {
    setCheckingInId(patientId)
    setError(null)
    try {
      const res = await patientsApi.checkIn(patientId)
      await loadConsultations()
      return res.consultation
    } catch (err) {
      setError(err instanceof Error ? err.message : CONSULTATION_TEXT.checkInError)
      return null
    } finally {
      setCheckingInId(null)
    }
  }, [loadConsultations])

  return {
    consultations,
    loading,
    checkingInId,
    error,
    loadConsultations,
    checkInPatient,
  }
}
