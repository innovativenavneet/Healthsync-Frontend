import { APP_TEXT, PATIENT_TEXT } from '../../../constants'
import { Modal } from '../../../shared/components'
import { useCreatePatientController } from '../controller/useCreatePatientController'
import { PatientAddressFields } from './PatientAddressFields'

interface CreatePatientModalProps {
  open: boolean
  onClose: () => void
  onCreated: () => void
}

export function CreatePatientModal({ open, onClose, onCreated }: CreatePatientModalProps) {
  const { form, submitting, error, updateField, handleSubmit } =
    useCreatePatientController(onCreated, onClose)

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={PATIENT_TEXT.createModalTitle}
      subtitle={PATIENT_TEXT.createModalSubtitle}
      maxWidthClass="max-w-[640px]"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="field-label">
            <span className="field-label-text">{PATIENT_TEXT.fullNameLabel}</span>
            <input required value={form.name} onChange={(e) => updateField('name', e.target.value)}
              placeholder={PATIENT_TEXT.fullNamePlaceholder} className="input-field" />
          </label>
          <label className="field-label">
            <span className="field-label-text">{PATIENT_TEXT.emailLabel}</span>
            <input required type="email" value={form.email} onChange={(e) => updateField('email', e.target.value)}
              placeholder={PATIENT_TEXT.emailPlaceholder} className="input-field" />
          </label>
          <label className="field-label sm:col-span-2">
            <span className="field-label-text">{PATIENT_TEXT.repEmailLabel}</span>
            <input type="email" value={form.representativeEmail}
              onChange={(e) => updateField('representativeEmail', e.target.value)}
              placeholder={PATIENT_TEXT.repEmailPlaceholder} className="input-field" />
          </label>
          <label className="field-label">
            <span className="field-label-text">{PATIENT_TEXT.phoneLabel}</span>
            <input value={form.phone} onChange={(e) => updateField('phone', e.target.value)}
              placeholder={PATIENT_TEXT.phonePlaceholder} className="input-field" />
          </label>
          <label className="field-label">
            <span className="field-label-text">{PATIENT_TEXT.ageLabel}</span>
            <input type="number" min={0} max={150} value={form.age}
              onChange={(e) => updateField('age', e.target.value)}
              placeholder={PATIENT_TEXT.agePlaceholder} className="input-field" />
          </label>
          <label className="field-label">
            <span className="field-label-text">{PATIENT_TEXT.dobLabel}</span>
            <input type="date" value={form.dateOfBirth}
              onChange={(e) => updateField('dateOfBirth', e.target.value)} className="input-field" />
          </label>
          <label className="field-label">
            <span className="field-label-text">{PATIENT_TEXT.genderLabel}</span>
            <select value={form.gender} onChange={(e) => updateField('gender', e.target.value)}
              className="input-field">
              <option value="male">{PATIENT_TEXT.genderMale}</option>
              <option value="female">{PATIENT_TEXT.genderFemale}</option>
              <option value="other">{PATIENT_TEXT.genderOther}</option>
            </select>
          </label>
        </div>

        <PatientAddressFields form={form} onChange={updateField} />
        {error && <p className="alert-error">{error}</p>}

        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="btn-secondary">
            {APP_TEXT.cancelLabel}
          </button>
          <button type="submit" disabled={submitting} className="btn-primary">
            {submitting ? PATIENT_TEXT.creatingLabel : PATIENT_TEXT.createButtonLabel}
          </button>
        </div>
      </form>
    </Modal>
  )
}
