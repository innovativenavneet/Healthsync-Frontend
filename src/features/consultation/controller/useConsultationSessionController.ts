import { useCallback, useEffect, useState } from 'react'
import { CONSULTATION_TEXT } from '../../../constants'
import { ApiError, consultationsApi, transcribeApi } from '../../../shared/api'
import type { ConsultationRecord, PrescriptionItem } from '../../../shared/types'
import { getConsultationPatientId, isConsultationCompleted } from '../model/consultation.model'
import { useAudioRecorder } from './useAudioRecorder'

export function useConsultationSessionController(consultationId: string) {
  const [consultation, setConsultation] = useState<ConsultationRecord | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [completing, setCompleting] = useState(false)
  const [uploadingAudio, setUploadingAudio] = useState(false)
  const [needsReportRetry, setNeedsReportRetry] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  const loadSession = useCallback(async () => {
    if (!consultationId) return
    setLoading(true)
    setError(null)
    try {
      setConsultation(await consultationsApi.getById(consultationId))
    } catch (err) {
      setError(err instanceof Error ? err.message : CONSULTATION_TEXT.loadSessionError)
    } finally {
      setLoading(false)
    }
  }, [consultationId])

  useEffect(() => {
    void loadSession()
  }, [loadSession])

  const uploadAudio = useCallback(async (file: File) => {
    if (!consultation) return
    setUploadingAudio(true)
    setError(null)
    setNotice(null)
    try {
      const patientId = getConsultationPatientId(consultation) || undefined
      await transcribeApi.uploadAudio(file, patientId, consultation._id)
      setNotice(CONSULTATION_TEXT.linkedTranscriptionsHeading)
      await loadSession()
    } catch (err) {
      setError(err instanceof Error ? err.message : CONSULTATION_TEXT.loadSessionError)
    } finally {
      setUploadingAudio(false)
    }
  }, [consultation, loadSession])

  const recorder = useAudioRecorder(
    (file) => void uploadAudio(file),
    () => setError(CONSULTATION_TEXT.micPermissionError),
  )

  const saveNotes = useCallback(
    async (payload: { symptoms: string; diagnosis: string; notes: string; prescriptions: PrescriptionItem[] }) => {
      if (!consultation) return false
      setSaving(true)
      setError(null)
      setNotice(null)
      try {
        await consultationsApi.update(consultation._id, {
          symptoms: payload.symptoms.trim() || undefined,
          diagnosis: payload.diagnosis.trim() || undefined,
          notes: payload.notes.trim() || undefined,
          prescriptions: payload.prescriptions.filter((p) => p.medication.trim()),
        })
        await loadSession()
        setNotice(CONSULTATION_TEXT.saveNotesSuccess)
        return true
      } catch (err) {
        setError(err instanceof Error ? err.message : CONSULTATION_TEXT.saveNotesError)
        return false
      } finally {
        setSaving(false)
      }
    },
    [consultation, loadSession],
  )

  const completeVisit = useCallback(async () => {
    if (!consultation) return
    setCompleting(true)
    setError(null)
    setNotice(null)
    try {
      const res = await consultationsApi.complete(consultation._id)
      setNeedsReportRetry(false)
      setNotice(res.message || CONSULTATION_TEXT.completeSuccess)
      await loadSession()
    } catch (err) {
      if (err instanceof ApiError && err.status === 502) {
        setNeedsReportRetry(true)
        setError(CONSULTATION_TEXT.completePartial502)
        await loadSession()
      } else {
        setError(err instanceof Error ? err.message : CONSULTATION_TEXT.completeError)
      }
    } finally {
      setCompleting(false)
    }
  }, [consultation, loadSession])

  return {
    consultation, loading, saving, completing, uploadingAudio, needsReportRetry,
    error, notice, ...recorder,
    isCompleted: isConsultationCompleted(consultation?.status),
    loadSession, uploadAudio, saveNotes, completeVisit,
  }
}
