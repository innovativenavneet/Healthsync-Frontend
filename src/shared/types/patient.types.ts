import type { ConsultationRecord } from './consultation.types'

export interface Address {
  street?: string
  city?: string
  state?: string
  zipCode?: string
  country?: string
}

export interface EmergencyContact {
  name?: string
  phone?: string
  relationship?: string
}

export interface MedicalHistoryEntry {
  _id?: string
  condition: string
  diagnosis: string
  treatment?: string
  prescription?: string
  date?: string
}

export type PatientStatus = 'active' | 'inactive' | 'discharged'

export interface PatientRecord {
  _id: string
  name: string
  email: string
  phone?: string
  age?: number
  dateOfBirth?: string
  gender?: string
  address?: Address
  emergencyContact?: EmergencyContact
  representativeEmail?: string
  medicalHistory?: MedicalHistoryEntry[]
  assignedDoctor?: string
  status?: PatientStatus | string
  createdAt?: string
  updatedAt?: string
}

export interface CreatePatientPayload {
  name: string
  email: string
  phone?: string
  age?: number
  dateOfBirth?: string
  gender?: 'male' | 'female' | 'other' | string
  representativeEmail?: string
  address?: Address
  emergencyContact?: EmergencyContact
}

export type UpdatePatientPayload = Partial<CreatePatientPayload> & {
  status?: PatientStatus | string
}

export interface AddMedicalHistoryPayload {
  condition: string
  diagnosis: string
  treatment?: string
  prescription?: string
  date?: string
}

export interface PatientsListResponse {
  success?: boolean
  patients: PatientRecord[]
}

export interface PatientDetailResponse {
  success?: boolean
  message?: string
  patient?: PatientRecord
  data?: PatientRecord
}

export interface MyPatientRecordResponse {
  success?: boolean
  message?: string
  patient?: PatientRecord | null
  consultations?: ConsultationRecord[]
}
