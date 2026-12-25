import { io, type Socket } from 'socket.io-client'
import type { PatientCheckedInEvent } from '../types'
import { API_BASE_URL } from './client'
import { getStoredToken } from './storage'

export interface CheckInSubscription {
  disconnect: () => void
}

export function subscribePatientCheckIn(
  onCheckIn: (event: PatientCheckedInEvent) => void,
  tokenOverride?: string | null,
): CheckInSubscription {
  const token = tokenOverride || getStoredToken()
  if (!token) {
    return { disconnect: () => undefined }
  }

  const socket: Socket = io(API_BASE_URL, {
    auth: { token },
    transports: ['websocket', 'polling'],
  })

  socket.on('patient:checked-in', (payload: PatientCheckedInEvent) => {
    onCheckIn(payload)
  })

  return {
    disconnect: () => {
      socket.off('patient:checked-in')
      socket.disconnect()
    },
  }
}
