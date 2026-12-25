import { APPOINTMENT_TEXT } from '../../../constants'
import { Modal } from '../../../shared/components'
import type { ConsultationRecord, PatientRecord } from '../../../shared/types'
import { useTranscribeController } from '../controller/useTranscribeController'
import { TranscribeList } from './TranscribeList'

interface ConsultationTranscribeModalProps {
  open: boolean
  patients: PatientRecord[]
  consultations?: ConsultationRecord[]
  initialPatientId?: string | null
  onClose: () => void
  onTranscribed?: () => void
}

export function ConsultationTranscribeModal({
  open,
  patients,
  consultations = [],
  initialPatientId,
  onClose,
  onTranscribed,
}: ConsultationTranscribeModalProps) {
  const ctrl = useTranscribeController(open, initialPatientId, onTranscribed)
  const activeConsultations = consultations.filter(
    (c) => (c.status || '').toLowerCase() !== 'completed',
  )

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={APPOINTMENT_TEXT.transcribeModalTitle}
      subtitle={APPOINTMENT_TEXT.transcribeModalSubtitle}
      maxWidthClass="max-w-[680px]"
    >
      <div className="flex flex-col gap-5">
        <form
          onSubmit={ctrl.handleUpload}
          className="flex flex-col gap-3 rounded-[8px] border border-border-light bg-pill-bg p-4"
        >
          <h3 className="subsection-heading">{APPOINTMENT_TEXT.uploadHeading}</h3>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="field-label">
              <span className="field-label-text">{APPOINTMENT_TEXT.patientOptionalLabel}</span>
              <select value={ctrl.patientId} onChange={(e) => ctrl.setPatientId(e.target.value)} className="input-field">
                <option value="">{APPOINTMENT_TEXT.noSpecificPatientOption}</option>
                {patients.map((p) => <option key={p._id} value={p._id}>{p.name}</option>)}
              </select>
            </label>

            <label className="field-label">
              <span className="field-label-text">{APPOINTMENT_TEXT.consultationOptionalLabel}</span>
              <select value={ctrl.consultationId} onChange={(e) => ctrl.setConsultationId(e.target.value)} className="input-field">
                <option value="">{APPOINTMENT_TEXT.noConsultationOption}</option>
                {activeConsultations.map((c) => (
                  <option key={c._id} value={c._id}>Visit #{c._id.slice(-6)}</option>
                ))}
              </select>
            </label>
          </div>

          <label className="field-label">
            <span className="field-label-text">{APPOINTMENT_TEXT.audioFileLabel}</span>
            <input type="file" accept=".wav,.mp3,.flac,.webm,.m4a,audio/*"
              onChange={(e) => ctrl.setAudioFile(e.target.files?.[0] || null)}
              className="rounded-[6px] border border-border-row bg-white px-3 py-2 font-open-sans text-[13px]" />
          </label>

          <div className="flex justify-end">
            <button type="submit" disabled={ctrl.uploading} className="btn-primary">
              {ctrl.uploading ? APPOINTMENT_TEXT.transcribingLabel : APPOINTMENT_TEXT.uploadButtonLabel}
            </button>
          </div>
        </form>

        {ctrl.error && <p className="alert-error">{ctrl.error}</p>}
        {ctrl.notice && <p className="alert-success">{ctrl.notice}</p>}

        <TranscribeList
          transcriptions={ctrl.transcriptions}
          selectedDetail={ctrl.selectedDetail}
          loading={ctrl.loading}
          loadingDetail={ctrl.loadingDetail}
          onRefresh={() => void ctrl.loadTranscriptions()}
          onInspect={(id) => void ctrl.inspectTranscription(id)}
          onCloseDetail={() => ctrl.setSelectedDetail(null)}
        />
      </div>
    </Modal>
  )
}
