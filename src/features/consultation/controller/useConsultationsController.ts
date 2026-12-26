import { useCallback, useEffect, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { CONSULTATION_TEXT } from '../../../constants'
import {
  consultationsApi,
  patientsApi,
  subscribePatientCheckIn,
} from '../../../shared/api'
import type { PatientCheckedInEvent } from '../../../shared/types'

export function useConsultationsController(
  enabled: boolean,
  onCheckInEvent?: (event: PatientCheckedInEvent) => void,
) {
  const [checkingInId, setCheckingInId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const queryClient = useQueryClient()
  const query = useQuery({
    queryKey: ['consultations'],
    queryFn: async () => (await consultationsApi.getAll()).consultations || [],
    enabled,
  })
  const loadConsultations = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: ['consultations'] })
  }, [queryClient])

  useEffect(() => {
    if (!enabled) return
    const sub = subscribePatientCheckIn((event) => {
      onCheckInEvent?.(event)
      void queryClient.invalidateQueries({ queryKey: ['consultations'] })
    })
    return () => sub.disconnect()
  }, [enabled, onCheckInEvent, queryClient])

  const checkInMutation = useMutation({
    mutationFn: (patientId: string) => patientsApi.checkIn(patientId),
  })
  const checkInPatient = useCallback(async (patientId: string) => {
    setCheckingInId(patientId)
    setError(null)
    try {
      const res = await checkInMutation.mutateAsync(patientId)
      await queryClient.invalidateQueries({ queryKey: ['consultations'] })
      return res.consultation
    } catch (err) {
      setError(err instanceof Error ? err.message : CONSULTATION_TEXT.checkInError)
      return null
    } finally {
      setCheckingInId(null)
    }
  }, [checkInMutation, queryClient])

  return {
    consultations: query.data || [],
    loading: query.isLoading,
    checkingInId,
    error: error || (query.error instanceof Error ? query.error.message : null),
    loadConsultations,
    checkInPatient,
  }
}
