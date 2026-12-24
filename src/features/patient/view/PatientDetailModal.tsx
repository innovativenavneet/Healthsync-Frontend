import { APP_TEXT, PATIENT_TEXT } from '../../../constants'
import { Modal } from '../../../shared/components'
import type { PatientRecord } from '../../../shared/types'
import { usePatientDetailController } from '../controller/usePatientDetailController'
import { PatientHistorySection } from './PatientHistorySection'
import { PatientSummaryBanner } from './PatientSummaryBanner'

interface PatientDetailModalProps {
  open: boolean
  patientId: string | null
  initialPatient?: PatientRecord | null
  onClose: () => void
  onUpdated: () => void
  onEmailPatient?: (patientId: string) => void
  onTranscribePatient?: (patientId: string) => void
}

export function PatientDetailModal(props: PatientDetailModalProps) {
  const ctrl = usePatientDetailController(
    props.open,
    props.patientId,
    props.initialPatient,
    props.onUpdated,
  )
  const { patient } = ctrl

  return (
    <Modal
      open={props.open}
      onClose={props.onClose}
      title={patient?.name || PATIENT_TEXT.detailFallbackTitle}
      subtitle={
        props.patientId
          ? `GET / PUT /api/patients/${props.patientId} • medical-history`
          : undefined
      }
      maxWidthClass="max-w-[660px]"
    >
      {ctrl.loading && !patient && (
        <p className="py-6 text-center font-open-sans text-[14px] text-text-muted">
          {PATIENT_TEXT.detailLoading}
        </p>
      )}
      {ctrl.error && <p className="alert-error mb-4">{ctrl.error}</p>}
      {ctrl.notice && <p className="alert-success mb-4">{ctrl.notice}</p>}

      {patient && (
        <div className="flex flex-col gap-5">
          <PatientSummaryBanner
            patient={patient}
            onEmailPatient={props.onEmailPatient}
            onTranscribePatient={props.onTranscribePatient}
          />

          <form
            onSubmit={ctrl.handleUpdate}
            className="flex flex-col gap-3 rounded-[8px] border border-border-light p-4"
          >
            <h3 className="subsection-heading">{PATIENT_TEXT.updateSectionHeading}</h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <input
                required
                value={ctrl.editName}
                onChange={(e) => ctrl.setEditName(e.target.value)}
                placeholder={PATIENT_TEXT.namePlaceholder}
                className="input-field"
              />
              <input
                value={ctrl.editPhone}
                onChange={(e) => ctrl.setEditPhone(e.target.value)}
                placeholder={PATIENT_TEXT.phoneLabel}
                className="input-field"
              />
              <input
                type="email"
                value={ctrl.editEmail}
                onChange={(e) => ctrl.setEditEmail(e.target.value)}
                placeholder={PATIENT_TEXT.editEmailPlaceholder}
                className="input-field"
              />
            </div>
            <div className="flex justify-end">
              <button type="submit" disabled={ctrl.savingUpdate} className="btn-nav-blue py-1.5">
                {ctrl.savingUpdate ? APP_TEXT.savingLabel : APP_TEXT.saveChangesLabel}
              </button>
            </div>
          </form>

          <PatientHistorySection
            condition={ctrl.condition}
            diagnosis={ctrl.diagnosis}
            treatment={ctrl.treatment}
            historyDate={ctrl.historyDate}
            savingHistory={ctrl.savingHistory}
            entries={patient.medicalHistory}
            onConditionChange={ctrl.setCondition}
            onDiagnosisChange={ctrl.setDiagnosis}
            onTreatmentChange={ctrl.setTreatment}
            onHistoryDateChange={ctrl.setHistoryDate}
            onSubmit={ctrl.handleAddHistory}
          />
        </div>
      )}
    </Modal>
  )
}
