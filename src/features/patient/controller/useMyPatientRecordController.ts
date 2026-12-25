import { useCallback, useEffect, useState } from 'react'
import { PROFILE_TEXT } from '../../../constants'
import { patientsApi } from '../../../shared/api'
import type { ConsultationRecord, PatientRecord } from '../../../shared/types'

export function useMyPatientRecordController(enabled: boolean) {
  const [patient, setPatient] = useState<PatientRecord | null>(null)
  const [consultations, setConsultations] = useState<ConsultationRecord[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadMyRecord = useCallback(async () => {
    if (!enabled) return
    setLoading(true)
    setError(null)
    try {
      const res = await patientsApi.getMe()
      setPatient(res.patient ?? null)
      setConsultations(res.consultations || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : PROFILE_TEXT.myRecordNotLinked)
    } finally {
      setLoading(false)
    }
  }, [enabled])

  useEffect(() => {
    void loadMyRecord()
  }, [loadMyRecord])

  return { patient, consultations, loading, error, refresh: loadMyRecord }
}
