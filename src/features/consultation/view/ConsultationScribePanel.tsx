import { useRef } from 'react'
import { CONSULTATION_TEXT } from '../../../constants'
import type { TranscriptionRecord } from '../../../shared/types'
import { extractTranscriptText } from '../model/consultation.model'

interface ConsultationScribePanelProps {
  transcriptions: TranscriptionRecord[]
  isRecording: boolean
  isPaused: boolean
  uploadingAudio: boolean
  isCompleted: boolean
  onStartRecording: () => void
  onTogglePause: () => void
  onStopRecording: () => void
  onUploadFile: (file: File) => void
}

export function ConsultationScribePanel(props: ConsultationScribePanelProps) {
  const fileRef = useRef<HTMLInputElement>(null)

  return (
    <section className="card-surface flex min-h-[540px] flex-col bg-white p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="m-0 font-inter text-[19px] font-bold text-[#001540]">
          {CONSULTATION_TEXT.speechHeading}
        </h2>
        {!props.isCompleted && (
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              disabled={!props.isRecording}
              onClick={props.onTogglePause}
              aria-label={props.isPaused ? CONSULTATION_TEXT.resumeAria : CONSULTATION_TEXT.pauseAria}
              className="flex size-9 cursor-pointer items-center justify-center rounded-full border-0 bg-[#606060] text-[12px] font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {props.isPaused ? '▶' : '❚❚'}
            </button>
            <button
              type="button"
              disabled={props.uploadingAudio}
              onClick={props.isRecording ? props.onStopRecording : props.onStartRecording}
              aria-label={props.isRecording ? CONSULTATION_TEXT.micStopAria : CONSULTATION_TEXT.micStartAria}
              className={`flex size-9 cursor-pointer items-center justify-center rounded-full border-0 text-[15px] text-white transition-colors disabled:opacity-50 ${
                props.isRecording ? 'bg-[#bf2727]' : 'bg-black hover:bg-[#0b5385]'
              }`}
            >
              {props.isRecording ? '■' : '🎙'}
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 rounded-[10px] border border-[#cacaca] bg-white p-4">
        {props.isRecording && (
          <p className="alert-error m-0 py-1.5 text-[12px]">
            {CONSULTATION_TEXT.recordingStatus}
          </p>
        )}
        {props.uploadingAudio && (
          <p className="m-0 rounded-[6px] bg-[#edf3fb] px-3 py-1.5 font-open-sans text-[12px] text-[#0b5385]">
            {CONSULTATION_TEXT.uploadingStatus}
          </p>
        )}

        {props.transcriptions.length === 0 ? (
          <p className="m-0 font-open-sans text-[14px] italic text-text-muted">
            {props.isCompleted
              ? CONSULTATION_TEXT.noTranscriptionsYet
              : CONSULTATION_TEXT.speechPlaceholder}
          </p>
        ) : (
          <div className="flex flex-1 flex-col gap-3 overflow-y-auto pr-1">
            {props.transcriptions.map((t, idx) => (
              <article
                key={t._id || idx}
                className="rounded-[8px] border border-border-light bg-[#f8fafd] p-3.5"
              >
                <div className="mb-1 flex items-center justify-between gap-2 text-[11px] text-text-muted">
                  <span className="font-semibold uppercase text-[#0b5385]">
                    {t.status || 'completed'}
                  </span>
                  {t.createdAt && (
                    <span>{new Date(t.createdAt).toLocaleTimeString()}</span>
                  )}
                </div>
                <p className="m-0 whitespace-pre-wrap font-open-sans text-[13.5px] leading-relaxed text-[#2a2a2a]">
                  {extractTranscriptText(t) || CONSULTATION_TEXT.noTranscriptionsYet}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>

      {!props.isCompleted && (
        <div className="mt-3 flex items-center justify-between gap-3">
          <input
            ref={fileRef}
            type="file"
            accept=".wav,.mp3,.flac,.webm,.m4a,audio/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) props.onUploadFile(file)
              e.target.value = ''
            }}
          />
          <button
            type="button"
            disabled={props.uploadingAudio}
            onClick={() => fileRef.current?.click()}
            className="btn-outline-navy py-1.5 text-[12px]"
          >
            {CONSULTATION_TEXT.uploadAudioLabel}
          </button>
          <span className="font-open-sans text-[11px] text-text-muted">
            WAV, MP3, FLAC, WebM, M4A
          </span>
        </div>
      )}
    </section>
  )
}
