import { API_PATHS } from '../../constants'
import type {
  AddMedicalHistoryPayload, AuthResponse, CheckInResponse,
  CompleteConsultationResponse, ConsultationDetailResponse, ConsultationRecord,
  ConsultationsListResponse, CreatePatientPayload, GenericApiResponse,
  GoogleLoginPayload, HealthCheckResponse, LoginPayload, MailPatientsResponse,
  MyPatientRecordResponse, PatientDetailResponse, PatientRecord,
  PatientsListResponse, SendEmailPayload, SignupPayload,
  TranscribeUploadResponse, TranscriptionDetailResponse, TranscriptionRecord,
  TranscriptionsListResponse, UpdateConsultationPayload, UpdatePatientPayload,
  VerifyEmailPayload,
} from '../types'
import { apiRequest } from './client'

export const authApi = {
  signup: (payload: SignupPayload) =>
    apiRequest<AuthResponse>(API_PATHS.authSignup, { method: 'POST', body: payload, auth: false }),
  login: (payload: LoginPayload) =>
    apiRequest<AuthResponse>(API_PATHS.authLogin, { method: 'POST', body: payload, auth: false }),
  googleLogin: (payload: GoogleLoginPayload) =>
    apiRequest<AuthResponse>(API_PATHS.authGoogleLogin, { method: 'POST', body: payload, auth: false }),
  verifyEmail: (payload: VerifyEmailPayload) =>
    apiRequest<GenericApiResponse & { patient?: PatientRecord }>(
      API_PATHS.authVerifyEmail,
      { method: 'POST', body: payload, auth: false },
    ),
  resendVerification: () =>
    apiRequest<GenericApiResponse>(API_PATHS.authResendVerification, { method: 'POST' }),
}

export const patientsApi = {
  getMe: () =>
    apiRequest<MyPatientRecordResponse>(API_PATHS.patientMe, { method: 'GET' }),
  create: (payload: CreatePatientPayload) =>
    apiRequest<PatientDetailResponse>(API_PATHS.patients, { method: 'POST', body: payload }),
  getAll: () =>
    apiRequest<PatientsListResponse>(API_PATHS.patients, { method: 'GET' }),
  getById: async (patientId: string): Promise<PatientRecord> => {
    const res = await apiRequest<PatientDetailResponse | PatientRecord>(
      API_PATHS.patientById(patientId),
      { method: 'GET' },
    )
    if (res && typeof res === 'object' && 'patient' in res && res.patient) return res.patient
    if (res && typeof res === 'object' && 'data' in res && res.data) return res.data
    return res as PatientRecord
  },
  update: (patientId: string, payload: UpdatePatientPayload) =>
    apiRequest<PatientDetailResponse>(API_PATHS.patientById(patientId), { method: 'PUT', body: payload }),
  addMedicalHistory: (patientId: string, payload: AddMedicalHistoryPayload) =>
    apiRequest<GenericApiResponse>(API_PATHS.patientMedicalHistory(patientId), { method: 'POST', body: payload }),
  checkIn: (patientId: string) =>
    apiRequest<CheckInResponse>(API_PATHS.patientCheckIn(patientId), { method: 'POST' }),
}

export const consultationsApi = {
  getAll: (patientId?: string) => {
    const query = patientId ? `?patientId=${encodeURIComponent(patientId)}` : ''
    return apiRequest<ConsultationsListResponse>(`${API_PATHS.consultations}${query}`, { method: 'GET' })
  },
  getById: async (consultationId: string): Promise<ConsultationRecord> => {
    const res = await apiRequest<ConsultationDetailResponse | ConsultationRecord>(
      API_PATHS.consultationById(consultationId),
      { method: 'GET' },
    )
    if (res && typeof res === 'object' && 'consultation' in res && res.consultation) return res.consultation
    if (res && typeof res === 'object' && 'data' in res && res.data) return res.data
    return res as ConsultationRecord
  },
  update: (consultationId: string, payload: UpdateConsultationPayload) =>
    apiRequest<ConsultationDetailResponse>(API_PATHS.consultationById(consultationId), {
      method: 'PUT',
      body: payload,
    }),
  complete: (consultationId: string) =>
    apiRequest<CompleteConsultationResponse>(API_PATHS.consultationComplete(consultationId), {
      method: 'POST',
    }),
}

export const mailApi = {
  getPatients: () => apiRequest<MailPatientsResponse>(API_PATHS.mailPatients, { method: 'GET' }),
  send: (payload: SendEmailPayload) =>
    apiRequest<GenericApiResponse>(API_PATHS.mail, { method: 'POST', body: payload }),
}

export const transcribeApi = {
  getAll: () => apiRequest<TranscriptionsListResponse>(API_PATHS.transcribe, { method: 'GET' }),
  getById: async (transcriptionId: string): Promise<TranscriptionRecord> => {
    const res = await apiRequest<TranscriptionDetailResponse | TranscriptionRecord>(
      API_PATHS.transcribeById(transcriptionId),
      { method: 'GET' },
    )
    if (
      res &&
      typeof res === 'object' &&
      'transcription' in res &&
      res.transcription &&
      typeof res.transcription === 'object'
    ) {
      return res.transcription
    }
    if (res && typeof res === 'object' && 'data' in res && res.data) return res.data
    return res as TranscriptionRecord
  },
  uploadAudio: (audioFile: File, patientId?: string, consultationId?: string) => {
    const formData = new FormData()
    formData.append('audio', audioFile)
    if (patientId) formData.append('patientId', patientId)
    if (consultationId) formData.append('consultationId', consultationId)
    return apiRequest<TranscribeUploadResponse>(API_PATHS.transcribe, {
      method: 'POST',
      body: formData,
      isFormData: true,
    })
  },
}

export const healthApi = {
  check: () => apiRequest<HealthCheckResponse>(API_PATHS.health, { method: 'GET', auth: false }),
}
