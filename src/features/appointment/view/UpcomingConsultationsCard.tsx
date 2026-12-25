import consultationsIllustration from '../../../assets/consultations-illustration.png'
import { APPOINTMENT_TEXT } from '../../../constants'
import type { ConsultationRecord } from '../../../shared/types'
import { getConsultationPatient, isConsultationCompleted } from '../../consultation'
import { formatConsultationTime, getConsultationTimestamp } from '../model/appointment.model'

interface UpcomingConsultationsCardProps {
  consultations?: ConsultationRecord[]
  loading?: boolean
  onOpenConsultation?: (consultationId: string) => void
}

export function UpcomingConsultationsCard({
  consultations = [],
  loading = false,
  onOpenConsultation,
}: UpcomingConsultationsCardProps) {
  return (
    <section
      aria-labelledby="upcoming-consultations-heading"
      className="card-surface relative flex min-h-[226px] w-full flex-col overflow-hidden px-[27px] pt-[24px] pb-[18px]"
    >
      <h2 id="upcoming-consultations-heading" className="section-heading mb-[12px]">
        {APPOINTMENT_TEXT.upcomingHeading}
      </h2>

      {loading && consultations.length === 0 ? (
        <p className="py-10 text-center font-open-sans text-[14px] text-text-muted">
          {APPOINTMENT_TEXT.loadingConsultationsText}
        </p>
      ) : consultations.length === 0 ? (
        <div className="relative flex flex-1 flex-col items-center justify-end pb-1">
          <div className="pointer-events-none h-[142px] w-[220px]">
            <img
              src={consultationsIllustration}
              alt={APPOINTMENT_TEXT.upcomingIllustrationAlt}
              className="size-full object-cover opacity-60"
            />
          </div>
          <p className="m-0 font-open-sans text-[13px] text-text-muted">
            {APPOINTMENT_TEXT.upcomingEmptyText}
          </p>
        </div>
      ) : (
        <ul className="m-0 flex list-none flex-col gap-[10px] p-0">
          {consultations.map((item) => {
            const completed = isConsultationCompleted(item.status)
            const patientName =
              getConsultationPatient(item)?.name ||
              item.diagnosis ||
              item.symptoms ||
              APPOINTMENT_TEXT.fallbackPatientName
            const rowContent = (
              <>
                <div className="min-w-0">
                  <p className="m-0 truncate font-open-sans text-[14px] font-semibold text-black">
                    {patientName}
                  </p>
                  <p className="m-0 font-open-sans text-[12px] text-text-subtle">
                    {formatConsultationTime(getConsultationTimestamp(item))}
                  </p>
                </div>
                <span className={completed ? 'hs-pill-active shrink-0' : 'hs-pill-scheduled shrink-0'}>
                  {completed
                    ? APPOINTMENT_TEXT.completedStatusLabel
                    : APPOINTMENT_TEXT.inProgressLabel}
                </span>
              </>
            )
            return (
              <li key={item._id}>
                {onOpenConsultation ? (
                  <button
                    type="button"
                    onClick={() => onOpenConsultation(item._id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-[7px] border border-border-row bg-surface-soft px-[16px] py-[10px] text-left transition-colors hover:bg-pill-bg/50"
                  >
                    {rowContent}
                  </button>
                ) : (
                  <div className="flex w-full items-center justify-between gap-3 rounded-[7px] border border-border-row bg-surface-soft px-[16px] py-[10px]">
                    {rowContent}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
