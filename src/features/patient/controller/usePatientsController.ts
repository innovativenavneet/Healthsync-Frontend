import { useEffect, useMemo, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { HOME_TEXT } from '../../../constants'
import { patientsApi } from '../../../shared/api'
import { mapPatientRecordToItem, type PatientItem } from '../model/patient.model'

export function usePatientsController(
  enabled: boolean,
  onError?: (message: string) => void,
) {
  const [searchQuery, setSearchQuery] = useState('')
  const queryClient = useQueryClient()
  const query = useQuery({
    queryKey: ['patients'],
    queryFn: async () => (await patientsApi.getAll()).patients || [],
    enabled,
  })
  useEffect(() => {
    if (!query.error) return
    onError?.(query.error instanceof Error ? query.error.message : HOME_TEXT.loadPatientsError)
  }, [onError, query.error])
  const livePatients = enabled ? (query.data ?? null) : null
  const loadPatients = () => queryClient.invalidateQueries({ queryKey: ['patients'] })

  const patientItems = useMemo<PatientItem[]>(() => {
    if (!livePatients || livePatients.length === 0) return []
    return livePatients.map(mapPatientRecordToItem)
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
    loading: query.isLoading,
    searchQuery,
    setSearchQuery,
    loadPatients,
  }
}
