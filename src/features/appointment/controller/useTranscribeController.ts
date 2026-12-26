import { useEffect, useState, type FormEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { APPOINTMENT_TEXT } from '../../../constants'
import { transcribeApi } from '../../../shared/api'
import { useTranscriptionSessionStore } from '../../../shared/state'
import type { TranscriptionRecord } from '../../../shared/types'

export function useTranscribeController(
  open: boolean,
  initialPatientId?: string | null,
  onTranscribed?: () => void,
) {
  const [selectedDetail, setSelectedDetail] = useState<TranscriptionRecord | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const queryClient = useQueryClient()
  const session = useTranscriptionSessionStore()
  const query = useQuery({
    queryKey: ['transcriptions'],
    queryFn: async () => (await transcribeApi.getAll()).transcriptions || [],
    enabled: open,
  })
  const detailMutation = useMutation({ mutationFn: (id: string) => transcribeApi.getById(id) })
  const uploadMutation = useMutation({
    mutationFn: () => transcribeApi.uploadAudio(
      session.audioFile as File,
      session.patientId || undefined,
      session.consultationId || undefined,
    ),
  })

  useEffect(() => {
    if (!open) return
    session.setPatientId(initialPatientId || session.patientId)
    session.setConsultationId('')
    setSelectedDetail(null)
    setNotice(null)
  }, [open, initialPatientId])

  const loadTranscriptions = () => queryClient.invalidateQueries({ queryKey: ['transcriptions'] })
  const inspectTranscription = async (id: string) => {
    setError(null)
    try {
      setSelectedDetail(await detailMutation.mutateAsync(id))
    } catch (err) {
      setError(err instanceof Error ? err.message : APPOINTMENT_TEXT.loadTranscriptionsError)
    }
  }
  const handleUpload = async (event: FormEvent) => {
    event.preventDefault()
    if (!session.audioFile) {
      setError(APPOINTMENT_TEXT.selectAudioError)
      return
    }
    setError(null)
    setNotice(null)
    try {
      await uploadMutation.mutateAsync()
      session.setAudioFile(null)
      await loadTranscriptions()
      setNotice(APPOINTMENT_TEXT.transcribeSuccessNotice)
      onTranscribed?.()
    } catch (err) {
      setError(err instanceof Error ? err.message : APPOINTMENT_TEXT.uploadTranscribeError)
    }
  }

  return {
    transcriptions: query.data || [],
    selectedDetail,
    loadingDetail: detailMutation.isPending,
    patientId: session.patientId,
    consultationId: session.consultationId,
    loading: query.isLoading,
    uploading: uploadMutation.isPending,
    error: error || (query.error instanceof Error ? query.error.message : null),
    notice,
    setPatientId: session.setPatientId,
    setConsultationId: session.setConsultationId,
    setAudioFile: session.setAudioFile,
    setSelectedDetail,
    loadTranscriptions,
    inspectTranscription,
    handleUpload,
  }
}
