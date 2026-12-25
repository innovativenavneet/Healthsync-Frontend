import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { APPOINTMENT_TEXT } from '../../../constants'
import { transcribeApi } from '../../../shared/api'
import type { TranscriptionRecord } from '../../../shared/types'

export function useTranscribeController(
  open: boolean,
  initialPatientId?: string | null,
  onTranscribed?: () => void,
) {
  const [transcriptions, setTranscriptions] = useState<TranscriptionRecord[]>([])
  const [selectedDetail, setSelectedDetail] = useState<TranscriptionRecord | null>(null)
  const [loadingDetail, setLoadingDetail] = useState(false)
  const [patientId, setPatientId] = useState(initialPatientId || '')
  const [consultationId, setConsultationId] = useState('')
  const [audioFile, setAudioFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const loadTranscriptions = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await transcribeApi.getAll()
      setTranscriptions(res.transcriptions || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : APPOINTMENT_TEXT.loadTranscriptionsError)
    } finally {
      setLoading(false)
    }
  }, [])

  const inspectTranscription = useCallback(async (id: string) => {
    setLoadingDetail(true)
    setError(null)
    try {
      const detail = await transcribeApi.getById(id)
      setSelectedDetail(detail)
    } catch (err) {
      setError(err instanceof Error ? err.message : APPOINTMENT_TEXT.loadTranscriptionsError)
    } finally {
      setLoadingDetail(false)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    setPatientId(initialPatientId || '')
    setConsultationId('')
    setSelectedDetail(null)
    setNotice(null)
    void loadTranscriptions()
  }, [open, initialPatientId, loadTranscriptions])

  const handleUpload = async (e: FormEvent) => {
    e.preventDefault()
    if (!audioFile) {
      setError(APPOINTMENT_TEXT.selectAudioError)
      return
    }
    setUploading(true)
    setError(null)
    setNotice(null)
    try {
      await transcribeApi.uploadAudio(
        audioFile,
        patientId || undefined,
        consultationId || undefined,
      )
      setAudioFile(null)
      setNotice(APPOINTMENT_TEXT.transcribeSuccessNotice)
      await loadTranscriptions()
      onTranscribed?.()
    } catch (err) {
      setError(err instanceof Error ? err.message : APPOINTMENT_TEXT.uploadTranscribeError)
    } finally {
      setUploading(false)
    }
  }

  return {
    transcriptions, selectedDetail, loadingDetail, patientId, consultationId,
    loading, uploading, error, notice,
    setPatientId, setConsultationId, setAudioFile, setSelectedDetail,
    loadTranscriptions, inspectTranscription, handleUpload,
  }
}
