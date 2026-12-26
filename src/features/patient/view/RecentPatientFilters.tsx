import { PATIENT_TEXT } from '../../../constants'
import type { AllPatientFilters } from '../controller/useAllPatientsController'

interface RecentPatientFiltersProps {
  draft: AllPatientFilters
  diseases: string[]
  onDraftChange: (draft: AllPatientFilters) => void
  onApply: () => void
  onClear: () => void
}

export function RecentPatientFilters({
  draft, diseases, onDraftChange, onApply, onClear,
}: RecentPatientFiltersProps) {
  return (
    <div className="absolute right-0 top-[54px] z-20 w-[280px] rounded-[8px] border border-border-row bg-surface p-4 shadow-lg">
      <div className="grid gap-3">
        <label className="field-label-text">
          {PATIENT_TEXT.dateFilterLabel}
          <input type="date" value={draft.date} onChange={(event) => onDraftChange({ ...draft, date: event.target.value })} className="input-field mt-1" />
        </label>
        <label className="field-label-text">
          {PATIENT_TEXT.diseaseFilterLabel}
          <select value={draft.disease} onChange={(event) => onDraftChange({ ...draft, disease: event.target.value })} className="input-field mt-1">
            <option value="all">{PATIENT_TEXT.allDiseasesLabel}</option>
            {diseases.map((disease) => <option key={disease} value={disease}>{disease}</option>)}
          </select>
        </label>
        <label className="field-label-text">
          {PATIENT_TEXT.appointmentFilterLabel}
          <select value={draft.appointment} onChange={(event) => onDraftChange({ ...draft, appointment: event.target.value })} className="input-field mt-1">
            <option value="all">{PATIENT_TEXT.allAppointmentsLabel}</option>
            <option value="with">{PATIENT_TEXT.hasAppointmentLabel}</option>
            <option value="without">{PATIENT_TEXT.noAppointmentLabel}</option>
          </select>
        </label>
        <div className="flex gap-2">
          <button type="button" className="btn-primary" onClick={onApply}>{PATIENT_TEXT.applyFiltersLabel}</button>
          <button type="button" className="btn-outline-navy" onClick={onClear}>{PATIENT_TEXT.clearFiltersLabel}</button>
        </div>
      </div>
    </div>
  )
}
