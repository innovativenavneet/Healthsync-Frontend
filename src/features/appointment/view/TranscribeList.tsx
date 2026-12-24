import { APP_TEXT, APPOINTMENT_TEXT } from '../../../constants'
import type { TranscriptionRecord } from '../../../shared/types'

interface TranscribeListProps {
  transcriptions: TranscriptionRecord[]
  loading: boolean
  onRefresh: () => void
}

export function TranscribeList({
  transcriptions,
  loading,
  onRefresh,
}: TranscribeListProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <h3 className="subsection-heading">
          {APPOINTMENT_TEXT.savedTranscriptionsHeading} ({transcriptions.length})
        </h3>
        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="btn-link text-[12px]"
        >
          {loading ? APP_TEXT.refreshingLabel : APP_TEXT.refreshLabel}
        </button>
      </div>

      {loading && transcriptions.length === 0 ? (
        <p className="py-4 text-center font-open-sans text-[13px] text-text-muted">
          {APPOINTMENT_TEXT.loadingTranscriptions}
        </p>
      ) : transcriptions.length === 0 ? (
        <p className="rounded-[6px] border border-border-light bg-surface-soft py-6 text-center font-open-sans text-[13px] text-text-muted">
          {APPOINTMENT_TEXT.emptyTranscriptions}
        </p>
      ) : (
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {transcriptions.map((item) => (
            <li
              key={item._id}
              className="rounded-[6px] border border-border-row bg-surface-soft p-3 font-open-sans text-[13px]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-black">
                  {item.status || APPOINTMENT_TEXT.defaultTranscriptionStatus}
                </span>
                <span className="text-[12px] text-text-subtle">
                  {item.createdAt
                    ? new Date(item.createdAt).toLocaleString()
                    : ''}
                </span>
              </div>
              <p className="mt-1 mb-0 text-text-muted">
                {item.transcription || APPOINTMENT_TEXT.processingFallback}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
