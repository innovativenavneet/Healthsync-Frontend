import { useCallback, useEffect, useMemo, useState } from 'react'
import { HOME_TEXT } from '../../../constants'
import { patientsApi } from '../../../shared/api'
import type { PatientRecord } from '../../../shared/types'
import {
  SAMPLE_RECENT_PATIENTS,
  mapPatientRecordToItem,
  type PatientItem,
} from '../model/patient.model'

export function usePatientsController(
  enabled: boolean,
  onError?: (message: string) => void,
) {
  const [livePatients, setLivePatients] = useState<PatientRecord[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const loadPatients = useCallback(async () => {
    if (!enabled) {
      setLivePatients(null)
      return
    }
    setLoading(true)
    try {
      const res = await patientsApi.getAll()
      setLivePatients(res.patients || [])
    } catch (err) {
      onError?.(err instanceof Error ? err.message : HOME_TEXT.loadPatientsError)
    } finally {
      setLoading(false)
    }
  }, [enabled, onError])

  useEffect(() => {
    void loadPatients()
  }, [loadPatients])

  const patientItems = useMemo<PatientItem[]>(() => {
    if (livePatients && livePatients.length > 0) {
      return livePatients.map(mapPatientRecordToItem)
    }
    if (livePatients && livePatients.length === 0) return []
    return SAMPLE_RECENT_PATIENTS
  }, [livePatients])

  const filteredPatients = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    const matched = query
      ? patientItems.filter((p) =>
          `${p.name} ${p.age} ${p.gender} ${p.condition}`
            .toLowerCase()
            .includes(query),
        )
      : patientItems
    return matched.slice(0, 4)
  }, [patientItems, searchQuery])

  return {
    livePatients,
    filteredPatients,
    loading,
    searchQuery,
    setSearchQuery,
    loadPatients,
  }
}
