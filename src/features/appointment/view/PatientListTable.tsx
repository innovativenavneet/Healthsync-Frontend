import { APP_TEXT, APPOINTMENT_TEXT } from '../../../constants'
import type { ConsultationRecord, PatientRecord } from '../../../shared/types'
import {
  computePatientAge,
  formatPatientDate,
  getPatientStatusClass,
} from '../../patient'
import { getConsultationPatientId, isConsultationCompleted } from '../../consultation'

interface PatientListTableProps {
  patients: PatientRecord[]
  consultations: ConsultationRecord[]
  checkingInId: string | null
  searchQuery: string
  statusFilter: string
  onSearchChange: (q: string) => void
  onStatusFilterChange: (s: string) => void
  onViewPatient: (patient: PatientRecord) => void
  onStartOrResume: (patient: PatientRecord, activeConsultationId?: string) => void
}

export function PatientListTable(props: PatientListTableProps) {
  const activeByPatient = new Map<string, string>()
  props.consultations.forEach((c) => {
    if (!isConsultationCompleted(c.status)) {
      const pid = getConsultationPatientId(c)
      if (pid) activeByPatient.set(pid, c._id)
    }
  })

  return (
    <section className="card-surface overflow-hidden p-5">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <input
            value={props.searchQuery}
            onChange={(e) => props.onSearchChange(e.target.value)}
            placeholder={APPOINTMENT_TEXT.searchPlaceholder}
            className="w-full rounded-[8px] border border-[#e7e8ee] bg-[#f4f6fa] px-4 py-2.5 font-inter text-[13px] text-[#2a2a2a] placeholder:text-[#8b8a8a] focus:border-[#0b5385] focus:outline-none"
          />
        </div>
        <select
          value={props.statusFilter}
          onChange={(e) => props.onStatusFilterChange(e.target.value)}
          aria-label={APPOINTMENT_TEXT.filterLabel}
          className="rounded-[8px] border border-[#c5d4e2] bg-white px-3.5 py-2.5 font-inter text-[13px] text-[#2a2a2a] focus:border-[#0b5385] focus:outline-none"
        >
          <option value="all">{APPOINTMENT_TEXT.filterAll}</option>
          <option value="active">{APPOINTMENT_TEXT.filterActive}</option>
          <option value="inactive">{APPOINTMENT_TEXT.filterInactive}</option>
          <option value="discharged">{APPOINTMENT_TEXT.filterDischarged}</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse">
          <thead>
            <tr>
              <th className="hs-table-head">{APPOINTMENT_TEXT.colSno}</th>
              <th className="hs-table-head">{APPOINTMENT_TEXT.colName}</th>
              <th className="hs-table-head">{APPOINTMENT_TEXT.colAge}</th>
              <th className="hs-table-head">{APPOINTMENT_TEXT.colLastVisited}</th>
              <th className="hs-table-head">{APPOINTMENT_TEXT.colStatus}</th>
              <th className="hs-table-head">{APPOINTMENT_TEXT.colContact}</th>
              <th className="hs-table-head">{APPOINTMENT_TEXT.colCondition}</th>
              <th className="hs-table-head">{APPOINTMENT_TEXT.colAction}</th>
              <th className="hs-table-head">{APPOINTMENT_TEXT.colSession}</th>
            </tr>
          </thead>
          <tbody>
            {props.patients.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-10 text-center font-open-sans text-[14px] text-text-muted">
                  {APPOINTMENT_TEXT.emptyTable}
                </td>
              </tr>
            ) : (
              props.patients.map((patient, idx) => {
                const latestHistory = patient.medicalHistory?.[patient.medicalHistory.length - 1]
                const activeVisitId = activeByPatient.get(patient._id)
                return (
                  <tr key={patient._id} className="transition-colors hover:bg-[#f8fafd]">
                    <td className="hs-table-cell font-semibold text-[#57637d]">
                      {String(idx + 1).padStart(2, '0')}
                    </td>
                    <td className="hs-table-cell">
                      <div className="font-semibold text-[#001540]">{patient.name}</div>
                      <div className="text-[11px] uppercase text-[#767c9f]">
                        {patient.gender || APP_TEXT.unknownLabel}
                      </div>
                    </td>
                    <td className="hs-table-cell font-medium">{computePatientAge(patient)}</td>
                    <td className="hs-table-cell">{formatPatientDate(patient.updatedAt || patient.createdAt)}</td>
                    <td className="hs-table-cell">
                      <span className={`${getPatientStatusClass(patient.status)} capitalize`}>
                        {patient.status || 'active'}
                      </span>
                    </td>
                    <td className="hs-table-cell">{patient.phone || patient.email}</td>
                    <td className="hs-table-cell">
                      <span className="hs-pill-neutral">
                        {latestHistory?.condition || patient.representativeEmail || APP_TEXT.notAvailable}
                      </span>
                    </td>
                    <td className="hs-table-cell">
                      <button type="button" onClick={() => props.onViewPatient(patient)} className="hs-btn-view">
                        {APPOINTMENT_TEXT.viewButton}
                      </button>
                    </td>
                    <td className="hs-table-cell">
                      <button
                        type="button"
                        disabled={props.checkingInId === patient._id}
                        onClick={() => props.onStartOrResume(patient, activeVisitId)}
                        className="hs-btn-start"
                      >
                        {activeVisitId ? APPOINTMENT_TEXT.resumeButton : APPOINTMENT_TEXT.startButton}
                      </button>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
