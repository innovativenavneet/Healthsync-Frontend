import { STORAGE_KEYS } from '../../constants'

export function getStoredToken(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEYS.token)
  } catch {
    return null
  }
}

export function setStoredToken(token: string | null): void {
  try {
    if (token) {
      window.localStorage.setItem(STORAGE_KEYS.token, token)
    } else {
      window.localStorage.removeItem(STORAGE_KEYS.token)
    }
  } catch {
    // Ignore storage restrictions
  }
}

export function getStoredJson<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

export function setStoredJson<T>(key: string, value: T | null): void {
  try {
    if (value !== null) {
      window.localStorage.setItem(key, JSON.stringify(value))
    } else {
      window.localStorage.removeItem(key)
    }
  } catch {
    // Ignore storage restrictions
  }
}
