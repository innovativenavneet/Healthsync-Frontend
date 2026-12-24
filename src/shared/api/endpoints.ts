import { API_PATHS } from '../../constants'
import type {
  AddMedicalHistoryPayload,
  AuthResponse,
  CreatePatientPayload,
  GenericApiResponse,
  GoogleLoginPayload,
  HealthCheckResponse,
  LoginPayload,
  MailPatientsResponse,
  PatientDetailResponse,
  PatientRecord,
  PatientsListResponse,
  SendEmailPayload,
  SignupPayload,
  TranscribeUploadResponse,
  TranscriptionsListResponse,
  UpdatePatientPayload,
} from '../types'
import { apiRequest } from './client'

export const authApi = {
  signup: (payload: SignupPayload) =>
    apiRequest<AuthResponse>(API_PATHS.authSignup, {
      method: 'POST',
      body: payload,
      auth: false,
    }),
  login: (payload: LoginPayload) =>
    apiRequest<AuthResponse>(API_PATHS.authLogin, {
      method: 'POST',
      body: payload,
      auth: false,
    }),
  googleLogin: (payload: GoogleLoginPayload) =>
    apiRequest<AuthResponse>(API_PATHS.authGoogleLogin, {
      method: 'POST',
      body: payload,
      auth: false,
    }),
}

export const patientsApi = {
  create: (payload: CreatePatientPayload) =>
    apiRequest<PatientDetailResponse>(API_PATHS.patients, {
      method: 'POST',
      body: payload,
    }),
  getAll: () =>
    apiRequest<PatientsListResponse>(API_PATHS.patients, { method: 'GET' }),
  getById: async (patientId: string): Promise<PatientRecord> => {
    const res = await apiRequest<PatientDetailResponse | PatientRecord>(
      API_PATHS.patientById(patientId),
      { method: 'GET' },
    )
    if (res && typeof res === 'object' && 'patient' in res && res.patient) {
      return res.patient
    }
    if (res && typeof res === 'object' && 'data' in res && res.data) {
      return res.data
    }
    return res as PatientRecord
  },
  update: (patientId: string, payload: UpdatePatientPayload) =>
    apiRequest<PatientDetailResponse>(API_PATHS.patientById(patientId), {
      method: 'PUT',
      body: payload,
    }),
  addMedicalHistory: (patientId: string, payload: AddMedicalHistoryPayload) =>
    apiRequest<GenericApiResponse>(API_PATHS.patientMedicalHistory(patientId), {
      method: 'POST',
      body: payload,
    }),
}

export const mailApi = {
  getPatients: () =>
    apiRequest<MailPatientsResponse>(API_PATHS.mailPatients, { method: 'GET' }),
  send: (payload: SendEmailPayload) =>
    apiRequest<GenericApiResponse>(API_PATHS.mail, {
      method: 'POST',
      body: payload,
    }),
}

export const transcribeApi = {
  getAll: () =>
    apiRequest<TranscriptionsListResponse>(API_PATHS.transcribe, { method: 'GET' }),
  uploadAudio: (audioFile: File, patientId?: string) => {
    const formData = new FormData()
    formData.append('audio', audioFile)
    if (patientId) formData.append('patientId', patientId)
    return apiRequest<TranscribeUploadResponse>(API_PATHS.transcribe, {
      method: 'POST',
      body: formData,
      isFormData: true,
    })
  },
}

export const healthApi = {
  check: () =>
    apiRequest<HealthCheckResponse>(API_PATHS.health, {
      method: 'GET',
      auth: false,
    }),
}
