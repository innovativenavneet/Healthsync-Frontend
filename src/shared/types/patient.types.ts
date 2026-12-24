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
  treatment: string
  date?: string
}

export interface PatientRecord {
  _id: string
  name: string
  email: string
  phone?: string
  dateOfBirth?: string
  gender?: string
  address?: Address
  emergencyContact?: EmergencyContact
  medicalHistory?: MedicalHistoryEntry[]
  assignedDoctor?: string
  status?: string
  createdAt?: string
  updatedAt?: string
}

export interface CreatePatientPayload {
  name: string
  email: string
  phone?: string
  dateOfBirth?: string
  gender?: 'male' | 'female' | 'other' | string
  address?: Address
  emergencyContact?: EmergencyContact
}

export type UpdatePatientPayload = Partial<CreatePatientPayload> & {
  status?: string
}

export interface AddMedicalHistoryPayload {
  condition: string
  diagnosis: string
  treatment: string
  date: string
}

export interface PatientsListResponse {
  success: boolean
  patients: PatientRecord[]
}

export interface PatientDetailResponse {
  success?: boolean
  message?: string
  patient?: PatientRecord
  data?: PatientRecord
}
