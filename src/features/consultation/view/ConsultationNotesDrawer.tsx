import { useEffect, useState, type FormEvent } from 'react'
import { APP_TEXT, CONSULTATION_TEXT } from '../../../constants'
import { Modal } from '../../../shared/components'
import type { ConsultationRecord, PrescriptionItem } from '../../../shared/types'
import { EMPTY_PRESCRIPTION } from '../model/consultation.model'

interface ConsultationNotesDrawerProps {
  open: boolean
  consultation: ConsultationRecord
  saving: boolean
  isCompleted: boolean
  onClose: () => void
  onSave: (payload: {
    symptoms: string
    diagnosis: string
    notes: string
    prescriptions: PrescriptionItem[]
  }) => Promise<boolean>
}

export function ConsultationNotesDrawer({
  open, consultation, saving, isCompleted, onClose, onSave,
}: ConsultationNotesDrawerProps) {
  const [symptoms, setSymptoms] = useState('')
  const [diagnosis, setDiagnosis] = useState('')
  const [notes, setNotes] = useState('')
  const [prescriptions, setPrescriptions] = useState<PrescriptionItem[]>([])

  useEffect(() => {
    if (!open) return
    setSymptoms(consultation.symptoms || '')
    setDiagnosis(consultation.diagnosis || '')
    setNotes(consultation.notes || '')
    setPrescriptions(
      consultation.prescriptions?.length
        ? consultation.prescriptions.map((p) => ({ ...p }))
        : [{ ...EMPTY_PRESCRIPTION }],
    )
  }, [open, consultation])

  const updateRx = (idx: number, key: keyof PrescriptionItem, value: string) => {
    setPrescriptions((prev) => prev.map((item, i) => (i === idx ? { ...item, [key]: value } : item)))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (isCompleted) return
    const ok = await onSave({ symptoms, diagnosis, notes, prescriptions })
    if (ok) onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={CONSULTATION_TEXT.notesModalTitle}
      subtitle={CONSULTATION_TEXT.notesModalSubtitle}
      maxWidthClass="max-w-[680px]"
    >
      {isCompleted && (
        <p className="alert-error mb-3">{CONSULTATION_TEXT.readOnlyCompletedNote}</p>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
        <label className="field-label">
          <span className="field-label-text">{CONSULTATION_TEXT.symptomsLabel}</span>
          <input disabled={isCompleted} value={symptoms} onChange={(e) => setSymptoms(e.target.value)}
            placeholder={CONSULTATION_TEXT.symptomsPlaceholder} className="input-field" />
        </label>
        <label className="field-label">
          <span className="field-label-text">{CONSULTATION_TEXT.diagnosisLabel}</span>
          <input disabled={isCompleted} value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)}
            placeholder={CONSULTATION_TEXT.diagnosisPlaceholder} className="input-field" />
        </label>
        <label className="field-label">
          <span className="field-label-text">{CONSULTATION_TEXT.notesLabel}</span>
          <textarea disabled={isCompleted} rows={3} value={notes} onChange={(e) => setNotes(e.target.value)}
            placeholder={CONSULTATION_TEXT.notesPlaceholder} className="input-field" />
        </label>

        <div className="flex flex-col gap-2 rounded-[8px] border border-border-light bg-[#f8fafd] p-3">
          <div className="flex items-center justify-between">
            <h3 className="subsection-heading">{CONSULTATION_TEXT.prescriptionsHeading}</h3>
            {!isCompleted && (
              <button type="button" onClick={() => setPrescriptions((p) => [...p, { ...EMPTY_PRESCRIPTION }])}
                className="btn-outline-navy py-1 text-[12px]">
                {CONSULTATION_TEXT.addPrescriptionLabel}
              </button>
            )}
          </div>
          {prescriptions.map((rx, idx) => (
            <div key={idx} className="grid grid-cols-1 gap-2 rounded-[6px] border border-border-light bg-white p-2.5 sm:grid-cols-2">
              <input disabled={isCompleted} value={rx.medication}
                onChange={(e) => updateRx(idx, 'medication', e.target.value)}
                placeholder={CONSULTATION_TEXT.medicationPlaceholder} className="input-field" />
              <input disabled={isCompleted} value={rx.dosage || ''}
                onChange={(e) => updateRx(idx, 'dosage', e.target.value)}
                placeholder={CONSULTATION_TEXT.dosagePlaceholder} className="input-field" />
              <input disabled={isCompleted} value={rx.frequency || ''}
                onChange={(e) => updateRx(idx, 'frequency', e.target.value)}
                placeholder={CONSULTATION_TEXT.frequencyPlaceholder} className="input-field" />
              <input disabled={isCompleted} value={rx.duration || ''}
                onChange={(e) => updateRx(idx, 'duration', e.target.value)}
                placeholder={CONSULTATION_TEXT.durationPlaceholder} className="input-field" />
              <input disabled={isCompleted} value={rx.instructions || ''}
                onChange={(e) => updateRx(idx, 'instructions', e.target.value)}
                placeholder={CONSULTATION_TEXT.instructionsPlaceholder} className="input-field sm:col-span-2" />
              {!isCompleted && prescriptions.length > 1 && (
                <button type="button"
                  onClick={() => setPrescriptions((p) => p.filter((_, i) => i !== idx))}
                  className="btn-secondary justify-self-end py-1 text-[11px] text-danger sm:col-span-2">
                  {CONSULTATION_TEXT.removeLabel}
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="btn-secondary">{APP_TEXT.cancelLabel}</button>
          {!isCompleted && (
            <button type="submit" disabled={saving} className="btn-primary">
              {saving ? APP_TEXT.savingLabel : APP_TEXT.saveChangesLabel}
            </button>
          )}
        </div>
      </form>
    </Modal>
  )
}
