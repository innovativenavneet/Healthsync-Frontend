export type UserRole = 'doctor' | 'patient' | 'admin'

export interface AuthUser {
  id?: string
  name?: string
  email?: string
  role?: UserRole | string
}

export interface SignupPayload {
  name: string
  email: string
  password: string
  role: UserRole
}

export interface LoginPayload {
  email: string
  password: string
}

export interface GoogleLoginPayload {
  token: string
  role?: UserRole
}

export interface AuthResponse {
  message: string
  token?: string
  user?: AuthUser
}

export interface GenericApiResponse {
  success?: boolean
  message?: string
}

export interface HealthCheckResponse {
  status: string
  message: string
}
