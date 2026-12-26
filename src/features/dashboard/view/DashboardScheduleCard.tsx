import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DASHBOARD_OVERVIEW_TEXT, ROUTE_PATHS } from '../../../constants'
import { CardShimmer } from '../../../shared/components'
import type { ConsultationRecord } from '../../../shared/types'
import { getConsultationPatient, isConsultationCompleted } from '../../consultation'
import {
  formatWeekRangeLabel,
  getHourColumnIndex,
  getWeekBounds,
} from '../model/dashboard.model'

interface DashboardScheduleCardProps {
  consultations: ConsultationRecord[]
  loading?: boolean
}

export function DashboardScheduleCard({ consultations, loading = false }: DashboardScheduleCardProps) {
  const navigate = useNavigate()
  const [weekOffset, setWeekOffset] = useState(0)

  const { start, end, byDay, totalInWeek } = useMemo(() => {
    const bounds = getWeekBounds(weekOffset)
    const map = new Map<string, Array<{ record: ConsultationRecord; col: number }>>()
    DASHBOARD_OVERVIEW_TEXT.weekDays.forEach((d) => map.set(d, []))

    let count = 0
    consultations.forEach((c) => {
      const rawDate = c.checkedInAt || c.createdAt
      if (!rawDate) return
      const dt = new Date(rawDate)
      if (Number.isNaN(dt.getTime())) return
      if (dt < bounds.start || dt > bounds.end) return
      const dayIdx = dt.getDay() - 1
      if (dayIdx < 0 || dayIdx > 5) return
      const dayKey = DASHBOARD_OVERVIEW_TEXT.weekDays[dayIdx]
      map.get(dayKey)?.push({ record: c, col: getHourColumnIndex(dt) })
      count += 1
    })

    return { start: bounds.start, end: bounds.end, byDay: map, totalInWeek: count }
  }, [consultations, weekOffset])

  return (
    <section className="card-surface overflow-hidden p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="m-0 font-inter text-[14px] font-bold tracking-[0.06em] uppercase text-[#001540]">
            {DASHBOARD_OVERVIEW_TEXT.scheduleHeading}
          </h2>
          <p className="mt-1 mb-0 font-open-sans text-[13px] text-text-muted">
            {DASHBOARD_OVERVIEW_TEXT.scheduleSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setWeekOffset((o) => o - 1)}
            className="btn-outline-navy px-2.5 py-1 text-[12px]"
          >
            {DASHBOARD_OVERVIEW_TEXT.prevWeekLabel}
          </button>
          <span className="rounded-full border border-[#c5d4e2] bg-white px-4 py-1.5 font-inter text-[12px] font-medium text-[#001540]">
            {formatWeekRangeLabel(start, end)}
          </span>
          <button
            type="button"
            onClick={() => setWeekOffset((o) => o + 1)}
            className="btn-outline-navy px-2.5 py-1 text-[12px]"
          >
            {DASHBOARD_OVERVIEW_TEXT.nextWeekLabel}
          </button>
          {weekOffset !== 0 && (
            <button
              type="button"
              onClick={() => setWeekOffset(0)}
              className="btn-link text-[12px]"
            >
              {DASHBOARD_OVERVIEW_TEXT.currentWeekLabel}
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <CardShimmer lines={5} />
      ) : totalInWeek === 0 ? (
        <p className="m-0 rounded-[8px] border border-border-light bg-surface-soft py-10 text-center font-open-sans text-[14px] text-text-muted">
          {DASHBOARD_OVERVIEW_TEXT.scheduleEmptyWeek}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <div className="min-w-[740px]">
            <div className="grid grid-cols-[64px_repeat(8,1fr)] border-b border-border-light pb-2 text-center font-inter text-[11px] font-medium text-[#57637d]">
              <span />
              {DASHBOARD_OVERVIEW_TEXT.timeSlots.map((slot) => (
                <span key={slot}>{slot}</span>
              ))}
            </div>

            {DASHBOARD_OVERVIEW_TEXT.weekDays.map((day) => {
              const items = byDay.get(day) || []
              return (
                <div
                  key={day}
                  className="grid grid-cols-[64px_repeat(8,1fr)] items-center border-b border-border-light py-3 text-[12px]"
                >
                  <span className="font-inter font-semibold text-[#4b4b4b]">{day}</span>
                  <div className="col-span-8 flex flex-wrap gap-2">
                    {items.map(({ record, col }) => (
                      <button
                        key={record._id}
                        type="button"
                        onClick={() => navigate(ROUTE_PATHS.consultationPath(record._id))}
                        className={`cursor-pointer truncate border-0 ${
                          isConsultationCompleted(record.status)
                            ? 'hs-schedule-green'
                            : 'hs-schedule-blue'
                        }`}
                        title={`${DASHBOARD_OVERVIEW_TEXT.timeSlots[col]} — ${
                          getConsultationPatient(record)?.name ||
                          DASHBOARD_OVERVIEW_TEXT.consultationFallbackLabel
                        }`}
                      >
                        {DASHBOARD_OVERVIEW_TEXT.timeSlots[col]} ·{' '}
                        {getConsultationPatient(record)?.name ||
                          DASHBOARD_OVERVIEW_TEXT.consultationFallbackLabel}
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </section>
  )
}
