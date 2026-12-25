import { PROFILE_TEXT } from '../../../constants'
import type { AuthUser } from '../../../shared/types'

export function getProfileSpecialty(user: AuthUser | null): string {
  const role = (user?.role || '').toLowerCase()
  if (role === 'patient') return PROFILE_TEXT.defaultSpecialtyPatient
  if (role === 'admin') return PROFILE_TEXT.defaultSpecialtyAdmin
  return PROFILE_TEXT.defaultSpecialtyDoctor
}

export function isUserVerified(user: AuthUser | null, verificationRequired: boolean): boolean {
  if (verificationRequired) return false
  if (user?.isEmailVerified === false || user?.emailVerified === false) return false
  return true
}
