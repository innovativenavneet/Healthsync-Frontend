import { APPOINTMENT_TEXT } from '../../../constants'
import { Modal } from '../../../shared/components'
import type { PatientRecord } from '../../../shared/types'
import { useTranscribeController } from '../controller/useTranscribeController'
import { TranscribeList } from './TranscribeList'

interface ConsultationTranscribeModalProps {
  open: boolean
  patients: PatientRecord[]
  initialPatientId?: string | null
  onClose: () => void
  onTranscribed?: () => void
}

export function ConsultationTranscribeModal({
  open,
  patients,
  initialPatientId,
  onClose,
  onTranscribed,
}: ConsultationTranscribeModalProps) {
  const ctrl = useTranscribeController(open, initialPatientId, onTranscribed)

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={APPOINTMENT_TEXT.transcribeModalTitle}
      subtitle={APPOINTMENT_TEXT.transcribeModalSubtitle}
      maxWidthClass="max-w-[660px]"
    >
      <div className="flex flex-col gap-5">
        <form
          onSubmit={ctrl.handleUpload}
          className="flex flex-col gap-3 rounded-[8px] border border-border-light bg-pill-bg p-4"
        >
          <h3 className="subsection-heading">{APPOINTMENT_TEXT.uploadHeading}</h3>

          <label className="field-label">
            <span className="field-label-text">
              {APPOINTMENT_TEXT.patientOptionalLabel}
            </span>
            <select
              value={ctrl.patientId}
              onChange={(e) => ctrl.setPatientId(e.target.value)}
              className="input-field"
            >
              <option value="">{APPOINTMENT_TEXT.noSpecificPatientOption}</option>
              {patients.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>

          <label className="field-label">
            <span className="field-label-text">
              {APPOINTMENT_TEXT.audioFileLabel}
            </span>
            <input
              type="file"
              accept="audio/*"
              onChange={(e) => ctrl.setAudioFile(e.target.files?.[0] || null)}
              className="rounded-[6px] border border-border-row bg-white px-3 py-2 font-open-sans text-[13px]"
            />
          </label>

          <div className="flex justify-end">
            <button type="submit" disabled={ctrl.uploading} className="btn-primary">
              {ctrl.uploading
                ? APPOINTMENT_TEXT.transcribingLabel
                : APPOINTMENT_TEXT.uploadButtonLabel}
            </button>
          </div>
        </form>

        {ctrl.error && <p className="alert-error">{ctrl.error}</p>}
        {ctrl.notice && <p className="alert-success">{ctrl.notice}</p>}

        <TranscribeList
          transcriptions={ctrl.transcriptions}
          loading={ctrl.loading}
          onRefresh={() => void ctrl.loadTranscriptions()}
        />
      </div>
    </Modal>
  )
}
