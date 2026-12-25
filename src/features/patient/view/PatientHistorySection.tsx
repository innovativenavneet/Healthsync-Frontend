import type { FormEvent } from 'react'
import { PATIENT_TEXT } from '../../../constants'
import type { MedicalHistoryEntry } from '../../../shared/types'

interface PatientHistorySectionProps {
  condition: string
  diagnosis: string
  treatment: string
  prescription: string
  historyDate: string
  savingHistory: boolean
  entries?: MedicalHistoryEntry[]
  onConditionChange: (v: string) => void
  onDiagnosisChange: (v: string) => void
  onTreatmentChange: (v: string) => void
  onPrescriptionChange: (v: string) => void
  onHistoryDateChange: (v: string) => void
  onSubmit: (e: FormEvent) => void
}

export function PatientHistorySection(props: PatientHistorySectionProps) {
  return (
    <>
      <form
        onSubmit={props.onSubmit}
        className="flex flex-col gap-3 rounded-[8px] border border-border-light bg-surface-soft p-4"
      >
        <h3 className="subsection-heading">{PATIENT_TEXT.historySectionHeading}</h3>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <input required value={props.condition}
            onChange={(e) => props.onConditionChange(e.target.value)}
            placeholder={PATIENT_TEXT.conditionPlaceholder} className="input-field" />
          <input required value={props.diagnosis}
            onChange={(e) => props.onDiagnosisChange(e.target.value)}
            placeholder={PATIENT_TEXT.diagnosisPlaceholder} className="input-field" />
          <input value={props.treatment}
            onChange={(e) => props.onTreatmentChange(e.target.value)}
            placeholder={PATIENT_TEXT.treatmentPlaceholder} className="input-field" />
          <input value={props.prescription}
            onChange={(e) => props.onPrescriptionChange(e.target.value)}
            placeholder={PATIENT_TEXT.prescriptionPlaceholder} className="input-field" />
          <input type="datetime-local" value={props.historyDate}
            onChange={(e) => props.onHistoryDateChange(e.target.value)}
            className="input-field sm:col-span-2" />
        </div>
        <div className="flex justify-end">
          <button type="submit" disabled={props.savingHistory} className="btn-primary py-1.5">
            {props.savingHistory ? PATIENT_TEXT.addingEntryLabel : PATIENT_TEXT.addEntryButton}
          </button>
        </div>
      </form>

      {props.entries && props.entries.length > 0 && (
        <div className="flex flex-col gap-2">
          <h3 className="subsection-heading">
            {PATIENT_TEXT.medicalHistoryHeading} ({props.entries.length})
          </h3>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {props.entries.map((entry, idx) => (
              <li
                key={entry._id || idx}
                className="rounded-[6px] border border-border-row bg-surface-soft px-3 py-2 font-open-sans text-[13px]"
              >
                <p className="m-0 font-semibold text-[#001540]">
                  {entry.condition} — {entry.diagnosis}
                </p>
                <p className="mt-0.5 mb-0 text-text-muted">
                  {[entry.treatment, entry.prescription].filter(Boolean).join(' • ') || '—'}
                  {entry.date ? ` • ${new Date(entry.date).toLocaleDateString()}` : ''}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
