import { useState, type FormEvent } from 'react'
import { PATIENT_TEXT } from '../../../constants'
import { patientsApi } from '../../../shared/api'
import {
  INITIAL_CREATE_PATIENT_FORM,
  type CreatePatientFormState,
} from '../model/patient.model'

export function useCreatePatientController(
  onCreated: () => void,
  onClose: () => void,
) {
  const [form, setForm] = useState<CreatePatientFormState>(INITIAL_CREATE_PATIENT_FORM)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const updateField = <K extends keyof CreatePatientFormState>(
    key: K,
    value: CreatePatientFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      const hasAddress = Boolean(
        form.street || form.city || form.state || form.zipCode || form.country,
      )
      const hasEmergency = Boolean(
        form.emergencyName || form.emergencyPhone || form.emergencyRelationship,
      )
      const parsedAge = form.age.trim() ? Number(form.age) : undefined
      await patientsApi.create({
        name: form.name.trim(),
        email: form.email.trim(),
        representativeEmail: form.representativeEmail.trim() || undefined,
        phone: form.phone.trim() || undefined,
        age: parsedAge !== undefined && !Number.isNaN(parsedAge) ? parsedAge : undefined,
        dateOfBirth: form.dateOfBirth || undefined,
        gender: form.gender,
        address: hasAddress
          ? {
              street: form.street.trim() || undefined,
              city: form.city.trim() || undefined,
              state: form.state.trim() || undefined,
              zipCode: form.zipCode.trim() || undefined,
              country: form.country.trim() || undefined,
            }
          : undefined,
        emergencyContact: hasEmergency
          ? {
              name: form.emergencyName.trim() || undefined,
              phone: form.emergencyPhone.trim() || undefined,
              relationship: form.emergencyRelationship.trim() || undefined,
            }
          : undefined,
      })
      setForm(INITIAL_CREATE_PATIENT_FORM)
      onCreated()
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : PATIENT_TEXT.createError)
    } finally {
      setSubmitting(false)
    }
  }

  return { form, submitting, error, updateField, handleSubmit }
}
