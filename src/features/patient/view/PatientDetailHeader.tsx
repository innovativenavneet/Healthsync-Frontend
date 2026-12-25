import { APP_TEXT, PATIENT_TEXT } from '../../../constants'
import type { PatientRecord } from '../../../shared/types'

interface PatientDetailHeaderProps {
  patient: PatientRecord | null
  startingCheckIn?: boolean
  onCheckIn?: (patientId: string) => void
  onClose: () => void
}

export function PatientDetailHeader({
  patient,
  startingCheckIn,
  onCheckIn,
  onClose,
}: PatientDetailHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-4 bg-[#0b5385] px-6 py-4 text-white">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-[8px] bg-[#00aa7c] text-[22px] font-bold text-white">
          +
        </div>
        <div>
          <h2 className="m-0 font-inter text-[18px] font-bold">{PATIENT_TEXT.hospitalHeader}</h2>
          <p className="m-0 font-open-sans text-[12px] text-white/80">{PATIENT_TEXT.hospitalAddress}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        {patient && onCheckIn && (
          <button
            type="button"
            disabled={startingCheckIn}
            onClick={() => onCheckIn(patient._id)}
            className="hs-btn-start px-4 py-2 text-[13px]"
          >
            {startingCheckIn ? PATIENT_TEXT.startingCheckInLabel : PATIENT_TEXT.startCheckInButton}
          </button>
        )}
        <button
          type="button"
          onClick={onClose}
          aria-label={APP_TEXT.closeModalAria}
          className="flex size-8 cursor-pointer items-center justify-center rounded-full border-0 bg-white/15 text-[20px] text-white hover:bg-white/25"
        >
          ×
        </button>
      </div>
    </div>
  )
}
