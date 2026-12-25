import type {
  ConsultationRecord,
  PatientRecord,
  PrescriptionItem,
  TranscriptionRecord,
} from '../../../shared/types'

export const EMPTY_PRESCRIPTION: PrescriptionItem = {
  medication: '',
  dosage: '',
  frequency: '',
  duration: '',
  instructions: '',
}

export function getConsultationPatient(
  c: ConsultationRecord | null | undefined,
): PatientRecord | null {
  if (!c) return null
  if (c.patient && typeof c.patient === 'object') return c.patient
  if (c.patientId && typeof c.patientId === 'object') return c.patientId
  return null
}

export function getConsultationPatientId(c: ConsultationRecord): string {
  if (typeof c.patient === 'string') return c.patient
  if (c.patient && typeof c.patient === 'object') return c.patient._id
  if (typeof c.patientId === 'string') return c.patientId
  if (c.patientId && typeof c.patientId === 'object') return c.patientId._id
  return ''
}

export function isConsultationCompleted(status?: string): boolean {
  return (status || '').toLowerCase() === 'completed'
}

export function extractTranscriptText(t?: TranscriptionRecord | string | null): string {
  if (!t) return ''
  if (typeof t === 'string') return t
  return t.transcript || t.transcription || t.text || ''
}

export function getConsultationTranscriptions(
  c: ConsultationRecord | null | undefined,
): TranscriptionRecord[] {
  if (!c) return []
  if (Array.isArray(c.transcriptions) && c.transcriptions.length > 0) {
    return c.transcriptions
  }
  if (c.transcription && typeof c.transcription === 'object') {
    return [c.transcription]
  }
  return []
}
