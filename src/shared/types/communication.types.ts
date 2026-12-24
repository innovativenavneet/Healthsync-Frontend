export interface MailPatient {
  _id: string
  name: string
  email: string
}

export interface MailPatientsResponse {
  success: boolean
  patients: MailPatient[]
}

export interface SendEmailPayload {
  patientId: string
  subject: string
  message: string
}

export interface TranscriptionRecord {
  _id: string
  patientId?: string
  audioFile?: string
  transcription?: string
  status?: string
  createdAt?: string
}

export interface TranscriptionsListResponse {
  success: boolean
  transcriptions: TranscriptionRecord[]
}

export interface TranscribeUploadResponse {
  success?: boolean
  message?: string
  transcription?: TranscriptionRecord | string
}
