import type { FormEvent } from 'react'
import { APP_TEXT, CHAT_TEXT } from '../../../constants'
import type { MailPatient } from '../../../shared/types'

interface EmailFormPanelProps {
  patients: MailPatient[]
  selectedPatient?: MailPatient | null
  patientId: string
  subject: string
  message: string
  loadingPatients: boolean
  sending: boolean
  error: string | null
  onPatientChange: (id: string) => void
  onSubjectChange: (value: string) => void
  onMessageChange: (value: string) => void
  onSubmit: (e: FormEvent) => void
  onCancel?: () => void
}

export function EmailFormPanel(props: EmailFormPanelProps) {
  return (
    <form onSubmit={props.onSubmit} className="flex flex-col gap-3">
      <label className="field-label">
        <span className="field-label-text">{CHAT_TEXT.recipientLabel}</span>
        <select
          required
          disabled={props.loadingPatients}
          value={props.patientId}
          onChange={(e) => props.onPatientChange(e.target.value)}
          className="input-field"
        >
          <option value="">
            {props.loadingPatients
              ? CHAT_TEXT.loadingPatientsOption
              : CHAT_TEXT.selectPatientOption}
          </option>
          {props.patients.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name} ({p.email})
            </option>
          ))}
        </select>
        {props.selectedPatient?.representativeEmail && (
          <span className="mt-1 font-open-sans text-[12px] text-text-muted">
            {CHAT_TEXT.repEmailNotePrefix}{' '}
            <strong className="text-navy">
              {props.selectedPatient.representativeEmail}
            </strong>{' '}
            • {CHAT_TEXT.repEmailDirectNote}
          </span>
        )}
      </label>

      <label className="field-label">
        <span className="field-label-text">{CHAT_TEXT.subjectLabel}</span>
        <input
          required
          value={props.subject}
          onChange={(e) => props.onSubjectChange(e.target.value)}
          placeholder={CHAT_TEXT.defaultSubject}
          className="input-field"
        />
      </label>

      <label className="field-label">
        <span className="field-label-text">{CHAT_TEXT.messageLabel}</span>
        <textarea
          required
          rows={4}
          value={props.message}
          onChange={(e) => props.onMessageChange(e.target.value)}
          placeholder={CHAT_TEXT.messagePlaceholder}
          className="input-field"
        />
      </label>

      {props.error && <p className="alert-error">{props.error}</p>}

      <div className="mt-1 flex justify-end gap-2">
        {props.onCancel && (
          <button type="button" onClick={props.onCancel} className="btn-secondary">
            {APP_TEXT.cancelLabel}
          </button>
        )}
        <button
          type="submit"
          disabled={props.sending || props.loadingPatients}
          className="btn-primary"
        >
          {props.sending ? CHAT_TEXT.sendingEmailLabel : CHAT_TEXT.sendEmailButton}
        </button>
      </div>
    </form>
  )
}
