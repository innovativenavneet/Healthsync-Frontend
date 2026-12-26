import { useCallback, useEffect, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { APPOINTMENT_TEXT, AUTH_TEXT, TOAST_DURATION_MS } from '../../../constants'
import { consultationsApi, healthApi, patientsApi, subscribePatientCheckIn, transcribeApi } from '../../../shared/api'
import { isConsultationCompleted } from '../../consultation'

export function useDashboardController() {
  const [notice, setNotice] = useState<string | null>(null)
  const queryClient = useQueryClient()
  const patientsQuery = useQuery({
    queryKey: ['patients'],
    queryFn: async () => (await patientsApi.getAll()).patients || [],
  })
  const consultationsQuery = useQuery({
    queryKey: ['consultations'],
    queryFn: async () => (await consultationsApi.getAll()).consultations || [],
  })
  const transcriptionsQuery = useQuery({
    queryKey: ['transcriptions'],
    queryFn: async () => (await transcribeApi.getAll()).transcriptions || [],
  })
  const showNotice = useCallback((message: string) => {
    setNotice(message)
    window.setTimeout(() => setNotice((curr) => (curr === message ? null : curr)), TOAST_DURATION_MS)
  }, [])
  const refreshData = useCallback(async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ['patients'] }),
      queryClient.invalidateQueries({ queryKey: ['consultations'] }),
      queryClient.invalidateQueries({ queryKey: ['transcriptions'] }),
    ])
  }, [queryClient])
  useEffect(() => {
    const sub = subscribePatientCheckIn((event) => {
      showNotice(`${APPOINTMENT_TEXT.checkedInToast} ${event.patient?.name || ''}`)
      void refreshData()
    })
    return () => sub.disconnect()
  }, [refreshData, showNotice])
  const healthMutation = useMutation({ mutationFn: () => healthApi.check() })
  const checkHealth = () => {
    healthMutation.reset()
    return healthMutation.mutateAsync()
  }
  const consultations = consultationsQuery.data || []
  const activeConsultations = consultations.filter((c) => !isConsultationCompleted(c.status))
  const completedConsultations = consultations.filter((c) => isConsultationCompleted(c.status))

  return {
    patients: patientsQuery.data || [],
    consultations,
    activeCount: activeConsultations.length,
    completedCount: completedConsultations.length,
    transcriptionsCount: transcriptionsQuery.data?.length || 0,
    health: healthMutation.data ?? null,
    healthError: healthMutation.error
      ? (healthMutation.error instanceof Error ? healthMutation.error.message : AUTH_TEXT.healthCheckFailedFallback)
      : null,
    checkingHealth: healthMutation.isPending,
    loading: patientsQuery.isLoading || consultationsQuery.isLoading || transcriptionsQuery.isLoading,
    notice,
    showNotice,
    refreshData,
    checkHealth,
  }
}
