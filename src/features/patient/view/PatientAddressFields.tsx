import { PATIENT_TEXT } from '../../../constants'
import type { CreatePatientFormState } from '../model/patient.model'

interface PatientAddressFieldsProps {
  form: CreatePatientFormState
  onChange: <K extends keyof CreatePatientFormState>(
    key: K,
    value: CreatePatientFormState[K],
  ) => void
}

export function PatientAddressFields({ form, onChange }: PatientAddressFieldsProps) {
  return (
    <>
      <fieldset className="m-0 rounded-[8px] border border-border-light p-3">
        <legend className="px-1 font-inter text-[12px] font-semibold text-navy">
          {PATIENT_TEXT.addressLegend}
        </legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <input
            value={form.street}
            onChange={(e) => onChange('street', e.target.value)}
            placeholder={PATIENT_TEXT.streetPlaceholder}
            className="input-field sm:col-span-2"
          />
          <input
            value={form.city}
            onChange={(e) => onChange('city', e.target.value)}
            placeholder={PATIENT_TEXT.cityPlaceholder}
            className="input-field"
          />
          <input
            value={form.state}
            onChange={(e) => onChange('state', e.target.value)}
            placeholder={PATIENT_TEXT.statePlaceholder}
            className="input-field"
          />
          <input
            value={form.zipCode}
            onChange={(e) => onChange('zipCode', e.target.value)}
            placeholder={PATIENT_TEXT.zipPlaceholder}
            className="input-field"
          />
          <input
            value={form.country}
            onChange={(e) => onChange('country', e.target.value)}
            placeholder={PATIENT_TEXT.countryPlaceholder}
            className="input-field"
          />
        </div>
      </fieldset>

      <fieldset className="m-0 rounded-[8px] border border-border-light p-3">
        <legend className="px-1 font-inter text-[12px] font-semibold text-navy">
          {PATIENT_TEXT.emergencyLegend}
        </legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <input
            value={form.emergencyName}
            onChange={(e) => onChange('emergencyName', e.target.value)}
            placeholder={PATIENT_TEXT.emergencyNamePlaceholder}
            className="input-field"
          />
          <input
            value={form.emergencyPhone}
            onChange={(e) => onChange('emergencyPhone', e.target.value)}
            placeholder={PATIENT_TEXT.emergencyPhonePlaceholder}
            className="input-field"
          />
          <input
            value={form.emergencyRelationship}
            onChange={(e) => onChange('emergencyRelationship', e.target.value)}
            placeholder={PATIENT_TEXT.emergencyRelationshipPlaceholder}
            className="input-field"
          />
        </div>
      </fieldset>
    </>
  )
}
