export const DEFAULT_API_BASE_URL =
  'https://healthsync-backend-2qcw.onrender.com'

export const API_PATHS = {
  authSignup: '/api/auth/signup',
  authLogin: '/api/auth/login',
  authGoogleLogin: '/api/auth/googleLogin',
  patients: '/api/patients',
  patientById: (id: string) => `/api/patients/${encodeURIComponent(id)}`,
  patientMedicalHistory: (id: string) =>
    `/api/patients/${encodeURIComponent(id)}/medical-history`,
  mailPatients: '/api/mail/patients',
  mail: '/api/mail',
  transcribe: '/api/transcribe',
  health: '/health',
} as const

export const API_ERROR_MESSAGES = {
  badRequest: 'Bad request. Please check the required fields.',
  unauthorized: 'Unauthorized. Please sign in with a valid account.',
  forbidden: 'Forbidden. A doctor account is required for this action.',
  notFound: 'Requested resource was not found.',
  tooManyRequests:
    'Too many requests to the server. Please wait a moment and try again.',
  serverWakingUp:
    'Backend server is waking up on Render. Wait ~30 seconds and retry.',
  serverError: 'Server error. Please try again shortly.',
  networkError:
    'Network or CORS error. Check your connection or backend availability.',
  requestFailed: (status: number) => `Request failed (${status}).`,
  authContextMissing: 'useAuth must be used inside an AuthProvider',
} as const
