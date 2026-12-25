import type { TranscriptionRecord } from './communication.types'
import type { PatientRecord } from './patient.types'

export interface PrescriptionItem {
  medication: string
  dosage?: string
  frequency?: string
  duration?: string
  instructions?: string
}

export type ConsultationStatus = 'in-progress' | 'in_progress' | 'completed' | string

export interface ConsultationRecord {
  _id: string
  patient?: PatientRecord | string
  patientId?: PatientRecord | string
  doctor?: string | { _id?: string; name?: string; email?: string }
  status: ConsultationStatus
  symptoms?: string
  diagnosis?: string
  notes?: string
  prescriptions?: PrescriptionItem[]
  transcriptions?: TranscriptionRecord[]
  transcription?: TranscriptionRecord | string
  reportSent?: boolean
  reportSentAt?: string
  checkedInAt?: string
  completedAt?: string
  createdAt?: string
  updatedAt?: string
}

export interface UpdateConsultationPayload {
  symptoms?: string
  diagnosis?: string
  notes?: string
  prescriptions?: PrescriptionItem[]
}

export interface CheckInResponse {
  success?: boolean
  message?: string
  consultation: ConsultationRecord
}

export interface ConsultationsListResponse {
  success?: boolean
  consultations: ConsultationRecord[]
}

export interface ConsultationDetailResponse {
  success?: boolean
  message?: string
  consultation?: ConsultationRecord
  data?: ConsultationRecord
}

export interface CompleteConsultationResponse {
  success?: boolean
  message?: string
  consultation?: ConsultationRecord
  reportSent?: boolean
}

export interface PatientCheckedInEvent {
  consultationId: string
  patient: {
    _id?: string
    id?: string
    name: string
  }
  checkedInAt: string
}
