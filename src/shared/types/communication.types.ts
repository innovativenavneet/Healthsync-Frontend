export interface MailPatient {
  _id: string
  name: string
  email: string
  representativeEmail?: string
}

export interface MailPatientsResponse {
  success?: boolean
  patients: MailPatient[]
}

export interface SendEmailPayload {
  patientId: string
  subject: string
  text: string
}

export interface TranscriptionRecord {
  _id: string
  patientId?: string | { _id: string; name?: string; email?: string }
  consultationId?: string
  audioFile?: string
  transcript?: string
  transcription?: string
  text?: string
  status?: string
  createdAt?: string
}

export interface TranscriptionsListResponse {
  success?: boolean
  transcriptions: TranscriptionRecord[]
}

export interface TranscriptionDetailResponse {
  success?: boolean
  transcription?: TranscriptionRecord
  data?: TranscriptionRecord
}

export interface TranscribeUploadResponse {
  success?: boolean
  message?: string
  transcriptionId?: string
  transcript?: string
  transcription?: TranscriptionRecord | string
}
