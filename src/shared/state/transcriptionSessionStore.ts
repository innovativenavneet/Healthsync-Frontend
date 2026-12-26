import { create } from 'zustand'

interface TranscriptionSessionState {
  patientId: string
  consultationId: string
  audioFile: File | null
  setPatientId: (patientId: string) => void
  setConsultationId: (consultationId: string) => void
  setAudioFile: (audioFile: File | null) => void
  reset: () => void
}

export const useTranscriptionSessionStore = create<TranscriptionSessionState>((set) => ({
  patientId: '',
  consultationId: '',
  audioFile: null,
  setPatientId: (patientId) => set({ patientId }),
  setConsultationId: (consultationId) => set({ consultationId }),
  setAudioFile: (audioFile) => set({ audioFile }),
  reset: () => set({ patientId: '', consultationId: '', audioFile: null }),
}))
