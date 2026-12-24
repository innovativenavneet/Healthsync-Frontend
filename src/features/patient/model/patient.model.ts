import { APP_TEXT } from '../../../constants'
import type { PatientRecord } from '../../../shared/types'

export interface PatientItem {
  id: string
  name: string
  age: string
  gender: string
  condition: string
  raw?: PatientRecord
}

export const SAMPLE_RECENT_PATIENTS: PatientItem[] = [
  {
    id: 'sample-1',
    name: 'Ms. Olivia Williams',
    age: '45 Yrs',
    gender: 'Female',
    condition: 'Fever and Cough',
  },
  {
    id: 'sample-2',
    name: 'Ms. Olivia Williams',
    age: '45 Yrs',
    gender: 'Female',
    condition: 'Fever and Cough',
  },
  {
    id: 'sample-3',
    name: 'Ms. Olivia Williams',
    age: '45 Yrs',
    gender: 'Female',
    condition: 'Fever and Cough',
  },
  {
    id: 'sample-4',
    name: 'Ms. Olivia Williams',
    age: '45 Yrs',
    gender: 'Female',
    condition: 'Fever and Cough',
  },
]

function computeAgeLabel(dateOfBirth?: string): string {
  if (!dateOfBirth) return APP_TEXT.notAvailable
  const dob = new Date(dateOfBirth)
  if (Number.isNaN(dob.getTime())) return APP_TEXT.notAvailable
  const now = new Date()
  let age = now.getFullYear() - dob.getFullYear()
  const monthDiff = now.getMonth() - dob.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < dob.getDate())) {
    age -= 1
  }
  return age >= 0 ? `${age} Yrs` : APP_TEXT.notAvailable
}

function capitalize(value?: string): string {
  if (!value) return APP_TEXT.unknownLabel
  return value.charAt(0).toUpperCase() + value.slice(1)
}

export function mapPatientRecordToItem(record: PatientRecord): PatientItem {
  const latestHistory =
    record.medicalHistory && record.medicalHistory.length > 0
      ? record.medicalHistory[record.medicalHistory.length - 1]
      : undefined
  return {
    id: record._id,
    name: record.name,
    age: computeAgeLabel(record.dateOfBirth),
    gender: capitalize(record.gender),
    condition: latestHistory?.condition || record.status || record.email,
    raw: record,
  }
}

export interface CreatePatientFormState {
  name: string
  email: string
  phone: string
  dateOfBirth: string
  gender: string
  street: string
  city: string
  state: string
  zipCode: string
  country: string
  emergencyName: string
  emergencyPhone: string
  emergencyRelationship: string
}

export const INITIAL_CREATE_PATIENT_FORM: CreatePatientFormState = {
  name: '',
  email: '',
  phone: '',
  dateOfBirth: '',
  gender: 'male',
  street: '',
  city: '',
  state: '',
  zipCode: '',
  country: '',
  emergencyName: '',
  emergencyPhone: '',
  emergencyRelationship: '',
}
