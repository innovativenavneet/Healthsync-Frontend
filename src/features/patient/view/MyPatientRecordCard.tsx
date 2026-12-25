import { PROFILE_TEXT } from '../../../constants'
import type { ConsultationRecord, PatientRecord } from '../../../shared/types'
import { computePatientAge, formatPatientDate } from '../model/patient.model'

interface MyPatientRecordCardProps {
  patient: PatientRecord | null
  consultations: ConsultationRecord[]
  loading: boolean
  error: string | null
}

export function MyPatientRecordCard({
  patient,
  consultations,
  loading,
  error,
}: MyPatientRecordCardProps) {
  return (
    <section className="card-surface p-6">
      <h2 className="subsection-heading mb-3 text-[16px]">
        {PROFILE_TEXT.myRecordHeading}
      </h2>

      {loading && (
        <p className="font-open-sans text-[13px] text-text-muted">
          {PROFILE_TEXT.myRecordLoading}
        </p>
      )}
      {error && <p className="alert-error">{error}</p>}
      {!loading && !error && !patient && (
        <p className="m-0 font-open-sans text-[13px] text-text-muted">
          {PROFILE_TEXT.myRecordNotLinked}
        </p>
      )}

      {patient && (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-3 rounded-[8px] bg-[#edf3fb] p-4 sm:grid-cols-3 text-[13px]">
            <div>
              <span className="block text-[11px] font-semibold uppercase text-text-muted">Name</span>
              <strong className="text-[#001540]">{patient.name}</strong>
            </div>
            <div>
              <span className="block text-[11px] font-semibold uppercase text-text-muted">Age / Gender</span>
              <strong className="capitalize text-[#001540]">
                {computePatientAge(patient)} · {patient.gender || '—'}
              </strong>
            </div>
            <div>
              <span className="block text-[11px] font-semibold uppercase text-text-muted">Status</span>
              <span className="hs-pill-active mt-0.5 capitalize">{patient.status || 'active'}</span>
            </div>
          </div>

          <div>
            <h3 className="m-0 mb-2 font-inter text-[13px] font-semibold text-[#001540]">
              {PROFILE_TEXT.completedConsultationsHeading} ({consultations.length})
            </h3>
            {consultations.length === 0 ? (
              <p className="m-0 font-open-sans text-[13px] text-text-muted">
                {PROFILE_TEXT.noCompletedConsultations}
              </p>
            ) : (
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {consultations.map((c) => (
                  <li
                    key={c._id}
                    className="rounded-[8px] border border-border-light bg-surface-soft p-3 text-[13px]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <strong className="text-[#001540]">
                        {c.diagnosis || c.symptoms || 'Completed Visit'}
                      </strong>
                      <span className="font-open-sans text-[12px] text-text-muted">
                        {formatPatientDate(c.completedAt || c.updatedAt || c.createdAt)}
                      </span>
                    </div>
                    {c.notes && (
                      <p className="mt-1 mb-0 font-open-sans text-text-muted">{c.notes}</p>
                    )}
                    {c.prescriptions && c.prescriptions.length > 0 && (
                      <p className="mt-1 mb-0 font-open-sans text-[12px] text-[#0b5385]">
                        Rx: {c.prescriptions.map((p) => p.medication).join(', ')}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
