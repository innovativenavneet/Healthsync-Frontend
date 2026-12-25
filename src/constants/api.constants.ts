export const DEFAULT_API_BASE_URL =
  'https://healthsync-backend-2qcw.onrender.com'

export const API_PATHS = {
  authSignup: '/api/auth/signup',
  authLogin: '/api/auth/login',
  authGoogleLogin: '/api/auth/googleLogin',
  authVerifyEmail: '/api/auth/verify-email',
  authResendVerification: '/api/auth/resend-verification',
  patients: '/api/patients',
  patientMe: '/api/patients/me',
  patientById: (id: string) => `/api/patients/${encodeURIComponent(id)}`,
  patientMedicalHistory: (id: string) =>
    `/api/patients/${encodeURIComponent(id)}/medical-history`,
  patientCheckIn: (id: string) =>
    `/api/patients/${encodeURIComponent(id)}/check-in`,
  mailPatients: '/api/mail/patients',
  mail: '/api/mail',
  transcribe: '/api/transcribe',
  transcribeById: (id: string) => `/api/transcribe/${encodeURIComponent(id)}`,
  consultations: '/api/consultations',
  consultationById: (id: string) =>
    `/api/consultations/${encodeURIComponent(id)}`,
  consultationComplete: (id: string) =>
    `/api/consultations/${encodeURIComponent(id)}/complete`,
  health: '/health',
} as const

export const API_ERROR_MESSAGES = {
  badRequest: 'Bad request. Please check the required fields.',
  unauthorized: 'Unauthorized. Please sign in with a valid account.',
  forbidden: 'Forbidden. You do not have permission for this action.',
  notFound: 'Requested resource was not found.',
  conflict: 'Conflict. An active record or link already exists.',
  tooManyRequests:
    'Too many requests. Please wait a minute before trying again.',
  serverWakingUp:
    'Backend server is waking up or email delivery failed (502). Wait and retry.',
  serverError: 'Server error. Please try again shortly.',
  networkError:
    'Network or CORS error. Check your connection or backend availability.',
  requestFailed: (status: number) => `Request failed (${status}).`,
  authContextMissing: 'useAuth must be used inside an AuthProvider',
} as const
