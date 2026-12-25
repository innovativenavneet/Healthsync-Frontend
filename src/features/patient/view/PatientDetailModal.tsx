import { APP_TEXT, PATIENT_TEXT } from '../../../constants'
import type { PatientRecord } from '../../../shared/types'
import { usePatientDetailController } from '../controller/usePatientDetailController'
import {
  computePatientAge,
  formatPatientDate,
  getPatientInitials,
  getPatientStatusClass,
} from '../model/patient.model'
import { PatientDetailHeader } from './PatientDetailHeader'
import { PatientHistorySection } from './PatientHistorySection'

interface PatientDetailModalProps {
  open: boolean
  patientId: string | null
  initialPatient?: PatientRecord | null
  startingCheckIn?: boolean
  onClose: () => void
  onUpdated: () => void
  onCheckIn?: (patientId: string) => void
  onEmailPatient?: (patientId: string) => void
  onTranscribePatient?: (patientId: string) => void
}

export function PatientDetailModal(props: PatientDetailModalProps) {
  const ctrl = usePatientDetailController(
    props.open, props.patientId, props.initialPatient, props.onUpdated,
  )
  if (!props.open) return null
  const { patient } = ctrl
  const fullAddress = patient?.address
    ? [patient.address.street, patient.address.city, patient.address.state, patient.address.zipCode]
        .filter(Boolean).join(', ')
    : ''

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
      onMouseDown={(e) => { if (e.target === e.currentTarget) props.onClose() }}
    >
      <div className="max-h-[92vh] w-full max-w-[780px] overflow-hidden rounded-[12px] bg-white shadow-2xl">
        <PatientDetailHeader
          patient={patient}
          startingCheckIn={props.startingCheckIn}
          onCheckIn={props.onCheckIn}
          onClose={props.onClose}
        />

        <div className="max-h-[calc(92vh-74px)] overflow-y-auto p-6">
          {ctrl.loading && !patient && (
            <p className="py-6 text-center font-open-sans text-[14px] text-text-muted">{PATIENT_TEXT.detailLoading}</p>
          )}
          {ctrl.error && <p className="alert-error mb-4">{ctrl.error}</p>}
          {ctrl.notice && <p className="alert-success mb-4">{ctrl.notice}</p>}

          {patient && (
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-light pb-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex size-12 items-center justify-center rounded-[10px] bg-[#d2e4ff] font-inter text-[16px] font-bold text-[#0648aa]">
                    {getPatientInitials(patient.name)}
                  </div>
                  <div>
                    <h3 className="m-0 font-inter text-[19px] font-bold text-[#001540]">{patient.name}</h3>
                    <p className="mt-0.5 mb-0 font-open-sans text-[13px] text-text-muted">
                      {[patient.gender, computePatientAge(patient), patient.phone].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                </div>
                <span className={`${getPatientStatusClass(patient.status)} capitalize`}>
                  {patient.status || 'active'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="flex flex-col gap-2 text-[13px]">
                  <p className="m-0 font-inter text-[11px] font-bold tracking-[0.08em] text-[#0e8577]">{PATIENT_TEXT.contactSectionHeading}</p>
                  <div className="flex justify-between border-b border-border-light py-1.5"><span className="text-text-muted">{PATIENT_TEXT.emailLabel}</span><strong className="text-[#001540]">{patient.email}</strong></div>
                  <div className="flex justify-between border-b border-border-light py-1.5"><span className="text-text-muted">{PATIENT_TEXT.repEmailLabel}</span><strong className="text-[#001540]">{patient.representativeEmail || APP_TEXT.notAvailable}</strong></div>
                  {fullAddress && <div className="flex justify-between border-b border-border-light py-1.5"><span className="text-text-muted">Address</span><strong className="text-right text-[#001540]">{fullAddress}</strong></div>}
                </div>
                <div className="flex flex-col gap-2 text-[13px]">
                  <p className="m-0 font-inter text-[11px] font-bold tracking-[0.08em] text-[#0e8577]">{PATIENT_TEXT.nextApptSectionHeading}</p>
                  <div className="flex justify-between border-b border-border-light py-1.5"><span className="text-text-muted">Last Updated</span><strong className="text-[#001540]">{formatPatientDate(patient.updatedAt || patient.createdAt)}</strong></div>
                  <div className="flex justify-between border-b border-border-light py-1.5"><span className="text-text-muted">History Entries</span><strong className="text-[#001540]">{patient.medicalHistory?.length || 0}</strong></div>
                  <div className="flex gap-2 pt-2">
                    {props.onEmailPatient && <button type="button" onClick={() => props.onEmailPatient?.(patient._id)} className="btn-outline-navy flex-1 py-1.5">{PATIENT_TEXT.sendEmailButton}</button>}
                    {props.onTranscribePatient && <button type="button" onClick={() => props.onTranscribePatient?.(patient._id)} className="btn-secondary flex-1 py-1.5">{PATIENT_TEXT.transcribeButton}</button>}
                  </div>
                </div>
              </div>

              <form onSubmit={ctrl.handleUpdate} className="flex flex-col gap-3 rounded-[8px] border border-border-light p-4">
                <h4 className="subsection-heading">{PATIENT_TEXT.updateSectionHeading}</h4>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input required value={ctrl.editName} onChange={(e) => ctrl.setEditName(e.target.value)} placeholder={PATIENT_TEXT.namePlaceholder} className="input-field" />
                  <input value={ctrl.editPhone} onChange={(e) => ctrl.setEditPhone(e.target.value)} placeholder={PATIENT_TEXT.phoneLabel} className="input-field" />
                  <input type="email" value={ctrl.editEmail} onChange={(e) => ctrl.setEditEmail(e.target.value)} placeholder={PATIENT_TEXT.editEmailPlaceholder} className="input-field" />
                  <input type="email" value={ctrl.editRepEmail} onChange={(e) => ctrl.setEditRepEmail(e.target.value)} placeholder={PATIENT_TEXT.repEmailPlaceholder} className="input-field" />
                  <select value={ctrl.editStatus} onChange={(e) => ctrl.setEditStatus(e.target.value)} className="input-field">
                    <option value="active">{PATIENT_TEXT.statusActive}</option>
                    <option value="inactive">{PATIENT_TEXT.statusInactive}</option>
                    <option value="discharged">{PATIENT_TEXT.statusDischarged}</option>
                  </select>
                  <button type="submit" disabled={ctrl.savingUpdate} className="btn-nav-blue w-full py-1.5">
                    {ctrl.savingUpdate ? APP_TEXT.savingLabel : APP_TEXT.saveChangesLabel}
                  </button>
                </div>
              </form>

              <PatientHistorySection
                condition={ctrl.condition} diagnosis={ctrl.diagnosis} treatment={ctrl.treatment}
                prescription={ctrl.prescription} historyDate={ctrl.historyDate} savingHistory={ctrl.savingHistory}
                entries={patient.medicalHistory} onConditionChange={ctrl.setCondition} onDiagnosisChange={ctrl.setDiagnosis}
                onTreatmentChange={ctrl.setTreatment} onPrescriptionChange={ctrl.setPrescription}
                onHistoryDateChange={ctrl.setHistoryDate} onSubmit={ctrl.handleAddHistory}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
