import { APP_TEXT, APPOINTMENT_TEXT } from '../../../constants'
import type { TranscriptionRecord } from '../../../shared/types'

interface TranscribeListProps {
  transcriptions: TranscriptionRecord[]
  selectedDetail?: TranscriptionRecord | null
  loading: boolean
  loadingDetail?: boolean
  onRefresh: () => void
  onInspect?: (id: string) => void
  onCloseDetail?: () => void
}

export function TranscribeList({
  transcriptions,
  selectedDetail,
  loading,
  loadingDetail,
  onRefresh,
  onInspect,
  onCloseDetail,
}: TranscribeListProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h3 className="subsection-heading">
          {APPOINTMENT_TEXT.savedTranscriptionsHeading} ({transcriptions.length})
        </h3>
        <button type="button" onClick={onRefresh} disabled={loading} className="btn-link text-[12px]">
          {loading ? APP_TEXT.refreshingLabel : APP_TEXT.refreshLabel}
        </button>
      </div>

      {selectedDetail && (
        <div className="rounded-[8px] border border-[#0b5385]/25 bg-[#edf3fb] p-3.5 text-[13px]">
          <div className="mb-1 flex items-center justify-between gap-2">
            <strong className="text-[#001540]">Transcription #{selectedDetail._id.slice(-6)}</strong>
            {onCloseDetail && (
              <button type="button" onClick={onCloseDetail} className="btn-link text-[12px]">
                {APPOINTMENT_TEXT.closeTranscriptDetail}
              </button>
            )}
          </div>
          <p className="m-0 whitespace-pre-wrap font-open-sans text-[#2a2a2a]">
            {selectedDetail.transcript || selectedDetail.transcription || selectedDetail.text || APPOINTMENT_TEXT.processingFallback}
          </p>
        </div>
      )}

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
            <li key={item._id} className="rounded-[6px] border border-border-row bg-surface-soft p-3 font-open-sans text-[13px]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-black">
                  {item.status || APPOINTMENT_TEXT.defaultTranscriptionStatus}
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-[12px] text-text-subtle">
                    {item.createdAt ? new Date(item.createdAt).toLocaleString() : ''}
                  </span>
                  {onInspect && (
                    <button type="button" disabled={loadingDetail} onClick={() => onInspect(item._id)}
                      className="btn-link text-[12px]">
                      {APPOINTMENT_TEXT.viewTranscriptDetail}
                    </button>
                  )}
                </div>
              </div>
              <p className="mt-1 mb-0 line-clamp-2 text-text-muted">
                {item.transcript || item.transcription || item.text || APPOINTMENT_TEXT.processingFallback}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
