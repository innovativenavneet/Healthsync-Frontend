import { PATIENT_TEXT } from '../../../constants'
import type { PatientRecord } from '../../../shared/types'

interface PatientSummaryBannerProps {
  patient: PatientRecord
  onEmailPatient?: (patientId: string) => void
  onTranscribePatient?: (patientId: string) => void
}

export function PatientSummaryBanner({
  patient,
  onEmailPatient,
  onTranscribePatient,
}: PatientSummaryBannerProps) {
  const addressParts = [
    patient.address?.street,
    patient.address?.city,
    patient.address?.state,
    patient.address?.zipCode,
    patient.address?.country,
  ].filter(Boolean)

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-border-light bg-pill-bg p-4">
      <div className="font-open-sans text-[13px] text-text-muted">
        <p className="m-0 font-inter text-[15px] font-semibold text-black">
          {patient.name}
        </p>
        <p className="mt-1 mb-0">
          {[patient.email, patient.phone, patient.gender, patient.status]
            .filter(Boolean)
            .join(' • ')}
        </p>
        {patient.address?.city && (
          <p className="mt-1 mb-0">{addressParts.join(', ')}</p>
        )}
        {patient.emergencyContact?.name && (
          <p className="mt-1 mb-0">
            {PATIENT_TEXT.emergencyPrefix} {patient.emergencyContact.name}
            {patient.emergencyContact.relationship
              ? ` (${patient.emergencyContact.relationship})`
              : ''}
            {patient.emergencyContact.phone
              ? ` • ${patient.emergencyContact.phone}`
              : ''}
          </p>
        )}
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onEmailPatient?.(patient._id)}
          className="btn-outline-navy bg-white px-3 py-1.5 text-[12px]"
        >
          {PATIENT_TEXT.sendEmailButton}
        </button>
        <button
          type="button"
          onClick={() => onTranscribePatient?.(patient._id)}
          className="btn-primary px-3 py-1.5 text-[12px]"
        >
          {PATIENT_TEXT.transcribeButton}
        </button>
      </div>
    </div>
  )
}
