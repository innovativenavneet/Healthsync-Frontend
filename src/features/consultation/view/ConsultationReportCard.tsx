import { useState } from 'react'
import { CONSULTATION_TEXT } from '../../../constants'
import type { ConsultationRecord, PatientRecord } from '../../../shared/types'
import { computePatientAge, formatPatientDate } from '../../patient'

interface ConsultationReportCardProps {
  consultation: ConsultationRecord
  patient: PatientRecord | null
  expanded: boolean
  onToggleExpand: () => void
}

export function ConsultationReportCard({
  consultation,
  patient,
  expanded,
  onToggleExpand,
}: ConsultationReportCardProps) {
  const [zoom, setZoom] = useState(1)
  const history = patient?.medicalHistory || []

  return (
    <section className="card-surface flex min-h-[540px] flex-col overflow-hidden bg-white">
      <div className="flex items-center justify-between border-b border-border-light bg-[#f8fafd] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.1).toFixed(2))))}
            aria-label={CONSULTATION_TEXT.zoomOutAria}
            className="flex size-7 cursor-pointer items-center justify-center rounded-full border-0 bg-[#163760] text-[14px] font-bold text-white hover:bg-[#1e4678]"
          >
            −
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.25, Number((z + 0.1).toFixed(2))))}
            aria-label={CONSULTATION_TEXT.zoomInAria}
            className="flex size-7 cursor-pointer items-center justify-center rounded-full border-0 bg-[#163760] text-[14px] font-bold text-white hover:bg-[#1e4678]"
          >
            +
          </button>
          <span className="ml-1 font-inter text-[11px] font-semibold text-text-muted">
            {Math.round(zoom * 100)}%
          </span>
        </div>
        <button
          type="button"
          onClick={onToggleExpand}
          aria-label={CONSULTATION_TEXT.expandAria}
          className="flex size-7 cursor-pointer items-center justify-center rounded-full border-0 bg-[#163760] text-[12px] font-bold text-white hover:bg-[#1e4678]"
        >
          {expanded ? '↙' : '↗'}
        </button>
      </div>

      <div className="flex-1 overflow-auto p-6">
        <div style={{ fontSize: `${zoom * 100}%` }} className="flex flex-col gap-4">
          <header className="border-b-2 border-[#0e8577] pb-3 text-center">
            <h2 className="m-0 font-inter text-[1.15em] font-bold text-[#0b5385]">
              {CONSULTATION_TEXT.hospitalName}
            </h2>
            <p className="mt-0.5 mb-0 font-open-sans text-[0.75em] text-text-muted">
              {CONSULTATION_TEXT.hospitalAddress} | {CONSULTATION_TEXT.reportSubtitle}
            </p>
          </header>

          <h3 className="m-0 text-center font-inter text-[0.95em] font-bold tracking-[0.04em] text-[#001540]">
            {CONSULTATION_TEXT.reportTitle}
          </h3>

          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 rounded-[8px] bg-[#edf3fb] p-3.5 text-[0.8em]">
            <div><span className="font-semibold text-[#57637d]">{CONSULTATION_TEXT.patientNameLabel}: </span><strong className="text-[#001540]">{patient?.name || '—'}</strong></div>
            <div><span className="font-semibold text-[#57637d]">{CONSULTATION_TEXT.reportIdLabel}: </span><span className="font-mono text-[0.9em] text-[#001540]">{consultation._id.slice(-8)}</span></div>
            <div><span className="font-semibold text-[#57637d]">{CONSULTATION_TEXT.ageGenderLabel}: </span><span className="capitalize text-[#001540]">{computePatientAge(patient || undefined)} / {patient?.gender || '—'}</span></div>
            <div><span className="font-semibold text-[#57637d]">{CONSULTATION_TEXT.checkedInLabel}: </span><span className="text-[#001540]">{formatPatientDate(consultation.checkedInAt || consultation.createdAt)}</span></div>
            <div><span className="font-semibold text-[#57637d]">{CONSULTATION_TEXT.contactLabel}: </span><span className="text-[#001540]">{patient?.phone || '—'}</span></div>
            <div><span className="font-semibold text-[#57637d]">{CONSULTATION_TEXT.repEmailLabel}: </span><span className="text-[#001540]">{patient?.representativeEmail || CONSULTATION_TEXT.notSetLabel}</span></div>
          </div>

          <div>
            <h4 className="m-0 mb-2 font-inter text-[0.85em] font-bold text-[#0e8577]">
              1. {CONSULTATION_TEXT.summarySection}
            </h4>
            <table className="w-full border-collapse text-[0.8em]">
              <tbody>
                <tr className="bg-[#001540] text-white"><th className="px-2.5 py-1.5 text-left">Field</th><th className="px-2.5 py-1.5 text-left">Value</th></tr>
                <tr className="border-b border-border-light"><td className="px-2.5 py-1.5 font-semibold text-[#57637d]">{CONSULTATION_TEXT.symptomsLabel}</td><td className="px-2.5 py-1.5">{consultation.symptoms || '—'}</td></tr>
                <tr className="border-b border-border-light bg-[#f8fafd]"><td className="px-2.5 py-1.5 font-semibold text-[#57637d]">{CONSULTATION_TEXT.diagnosisLabel}</td><td className="px-2.5 py-1.5">{consultation.diagnosis || '—'}</td></tr>
                <tr className="border-b border-border-light"><td className="px-2.5 py-1.5 font-semibold text-[#57637d]">{CONSULTATION_TEXT.notesLabel}</td><td className="px-2.5 py-1.5">{consultation.notes || '—'}</td></tr>
              </tbody>
            </table>
          </div>

          {consultation.prescriptions && consultation.prescriptions.length > 0 && (
            <div>
              <h4 className="m-0 mb-2 font-inter text-[0.85em] font-bold text-[#0e8577]">
                2. {CONSULTATION_TEXT.prescriptionsHeading}
              </h4>
              <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[0.8em]">
                {consultation.prescriptions.map((rx, idx) => (
                  <li key={`${rx.medication}-${idx}`} className="rounded-[6px] border border-border-light bg-[#f8fafd] px-3 py-2">
                    <strong className="text-[#001540]">{rx.medication}</strong>{' '}
                    <span className="text-text-muted">
                      {[rx.dosage, rx.frequency, rx.duration, rx.instructions].filter(Boolean).join(' · ')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="m-0 mb-2 font-inter text-[0.85em] font-bold text-[#0e8577]">
              3. {CONSULTATION_TEXT.historySection}
            </h4>
            {history.length === 0 ? (
              <p className="m-0 font-open-sans text-[0.8em] text-text-muted">{CONSULTATION_TEXT.noHistory}</p>
            ) : (
              <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[0.8em]">
                {history.map((h, i) => (
                  <li key={h._id || i} className="border-b border-border-light py-1">
                    <strong>{h.condition}</strong> — {h.diagnosis}
                    {(h.treatment || h.prescription) && <span className="text-text-muted"> ({[h.treatment, h.prescription].filter(Boolean).join(', ')})</span>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
