import { useState } from 'react'
import { PATIENT_TEXT } from '../../../constants'
import { Modal } from '../../../shared/components'
import type { ConsultationRecord, PatientRecord } from '../../../shared/types'
import { useAllPatientsController } from '../controller/useAllPatientsController'

interface AllPatientsModalProps {
  open: boolean
  patients: PatientRecord[]
  consultations: ConsultationRecord[]
  onClose: () => void
  onViewDetails: (patient: PatientRecord) => void
}

export function AllPatientsModal({
  open, patients, consultations, onClose, onViewDetails,
}: AllPatientsModalProps) {
  const [filtersOpen, setFiltersOpen] = useState(false)
  const ctrl = useAllPatientsController(patients, consultations)
  return (
    <Modal
      open={open}
      title={PATIENT_TEXT.allPatientsTitle}
      subtitle={PATIENT_TEXT.allPatientsSubtitle}
      maxWidthClass="max-w-[900px]"
      onClose={onClose}
    >
      <div className="mb-4 flex gap-3">
        <input
          value={ctrl.search}
          onChange={(event) => ctrl.setSearch(event.target.value)}
          placeholder={PATIENT_TEXT.searchPlaceholder}
          className="min-w-0 flex-1 rounded-[8px] border border-border-row px-3 py-2.5"
        />
        <button
          type="button"
          className={`btn-outline-navy ${filtersOpen ? 'bg-icon-tint ring-2 ring-navy/30' : ''}`}
          onClick={() => setFiltersOpen((value) => !value)}
          aria-expanded={filtersOpen}
          aria-pressed={filtersOpen}
        >
          {PATIENT_TEXT.filterButtonLabel}
        </button>
      </div>
      {filtersOpen && (
        <div className="mb-4 grid gap-3 rounded-[8px] bg-surface-soft p-4 md:grid-cols-3">
          <label className="field-label-text">
            {PATIENT_TEXT.dateFilterLabel}
            <input type="date" value={ctrl.draft.date} onChange={(e) => ctrl.setDraft({ ...ctrl.draft, date: e.target.value })} className="input-field mt-1" />
          </label>
          <label className="field-label-text">
            {PATIENT_TEXT.diseaseFilterLabel}
            <select value={ctrl.draft.disease} onChange={(e) => ctrl.setDraft({ ...ctrl.draft, disease: e.target.value })} className="input-field mt-1">
              <option value="all">{PATIENT_TEXT.allDiseasesLabel}</option>
              {ctrl.diseases.map((disease) => <option key={disease} value={disease}>{disease}</option>)}
            </select>
          </label>
          <label className="field-label-text">
            {PATIENT_TEXT.appointmentFilterLabel}
            <select value={ctrl.draft.appointment} onChange={(e) => ctrl.setDraft({ ...ctrl.draft, appointment: e.target.value })} className="input-field mt-1">
              <option value="all">{PATIENT_TEXT.allAppointmentsLabel}</option>
              <option value="with">{PATIENT_TEXT.hasAppointmentLabel}</option>
              <option value="without">{PATIENT_TEXT.noAppointmentLabel}</option>
            </select>
          </label>
          <div className="flex gap-2 md:col-span-3">
            <button type="button" className="btn-primary" onClick={ctrl.applyFilters}>{PATIENT_TEXT.applyFiltersLabel}</button>
            <button type="button" className="btn-outline-navy" onClick={ctrl.clearFilters}>{PATIENT_TEXT.clearFiltersLabel}</button>
          </div>
        </div>
      )}
      <div className="max-h-[55vh] overflow-y-auto">
        {ctrl.filtered.length === 0 ? (
          <p className="py-10 text-center text-text-muted">{PATIENT_TEXT.noFilteredPatients}</p>
        ) : ctrl.filtered.map((patient) => (
          <div key={patient._id} className="flex items-center justify-between gap-3 border-b border-border-row py-3">
            <div>
              <div className="font-semibold">{patient.name}</div>
              <div className="text-[12px] text-text-muted">{patient.email} • {patient.phone || '—'}</div>
            </div>
            <button type="button" className="hs-btn-view" onClick={() => onViewDetails(patient)}>
              {PATIENT_TEXT.viewDetailsLabel}
            </button>
          </div>
        ))}
      </div>
    </Modal>
  )
}
