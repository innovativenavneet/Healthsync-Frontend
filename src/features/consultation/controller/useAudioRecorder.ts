import { useCallback, useRef, useState } from 'react'

export function useAudioRecorder(
  onRecorded: (file: File) => void,
  onPermissionError: () => void,
) {
  const [isRecording, setIsRecording] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const recorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      chunksRef.current = []
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data)
      }
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' })
        const file = new File([blob], `consultation-${Date.now()}.webm`, { type: blob.type })
        onRecorded(file)
      }
      recorder.start()
      recorderRef.current = recorder
      setIsRecording(true)
      setIsPaused(false)
    } catch {
      onPermissionError()
    }
  }, [onRecorded, onPermissionError])

  const togglePause = useCallback(() => {
    const rec = recorderRef.current
    if (!rec) return
    if (rec.state === 'recording') {
      rec.pause()
      setIsPaused(true)
    } else if (rec.state === 'paused') {
      rec.resume()
      setIsPaused(false)
    }
  }, [])

  const stopRecording = useCallback(() => {
    const rec = recorderRef.current
    if (rec && rec.state !== 'inactive') rec.stop()
    setIsRecording(false)
    setIsPaused(false)
  }, [])

  return { isRecording, isPaused, startRecording, togglePause, stopRecording }
}
