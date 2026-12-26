import { useQuery, useQueryClient } from '@tanstack/react-query'
import { PROFILE_TEXT } from '../../../constants'
import { patientsApi } from '../../../shared/api'

export function useMyPatientRecordController(enabled: boolean) {
  const queryClient = useQueryClient()
  const query = useQuery({
    queryKey: ['my-patient-record'],
    queryFn: () => patientsApi.getMe(),
    enabled,
  })
  const refresh = () => queryClient.invalidateQueries({ queryKey: ['my-patient-record'] })
  const error = query.error
    ? (query.error instanceof Error ? query.error.message : PROFILE_TEXT.myRecordNotLinked)
    : null
  return {
    patient: query.data?.patient ?? null,
    consultations: query.data?.consultations || [],
    loading: query.isLoading,
    error,
    refresh,
  }
}
