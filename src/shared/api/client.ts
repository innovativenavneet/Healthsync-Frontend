import { API_ERROR_MESSAGES } from '../../constants'
import { getStoredToken } from './storage'

export const API_BASE_URL = String(
  import.meta.env.VITE_API_BASE_URL || '',
)
  .trim()
  .replace(/\/+$/, '')

const REQUEST_BASE_URL = import.meta.env.DEV ? '' : API_BASE_URL

export class ApiError extends Error {
  status: number
  data?: unknown

  constructor(message: string, status: number, data?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

let unauthorizedHandler: (() => void) | null = null

export function setUnauthorizedHandler(handler: (() => void) | null): void {
  unauthorizedHandler = handler
}

function getFriendlyErrorMessage(status: number, serverMessage?: string): string {
  if (serverMessage) return serverMessage
  switch (status) {
    case 400:
      return API_ERROR_MESSAGES.badRequest
    case 401:
      return API_ERROR_MESSAGES.unauthorized
    case 403:
      return API_ERROR_MESSAGES.forbidden
    case 404:
      return API_ERROR_MESSAGES.notFound
    case 409:
      return API_ERROR_MESSAGES.conflict
    case 429:
      return API_ERROR_MESSAGES.tooManyRequests
    case 502:
    case 503:
    case 504:
      return API_ERROR_MESSAGES.serverWakingUp
    default:
      return status >= 500
        ? API_ERROR_MESSAGES.serverError
        : API_ERROR_MESSAGES.requestFailed(status)
  }
}

async function parseResponseBody(response: Response): Promise<unknown> {
  const contentType = response.headers.get('content-type') || ''
  try {
    if (contentType.includes('application/json')) {
      return await response.json()
    }
    const text = await response.text()
    return text ? { message: text } : undefined
  } catch {
    return undefined
  }
}

function extractServerMessage(data: unknown): string | undefined {
  if (typeof data !== 'object' || data === null) return undefined
  if ('message' in data) return String((data as { message?: unknown }).message ?? '')
  if ('error' in data) return String((data as { error?: unknown }).error ?? '')
  return undefined
}

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: unknown
  auth?: boolean
  isFormData?: boolean
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { method = 'GET', body, auth = true, isFormData = false } = options
  const headers: Record<string, string> = {}

  if (!isFormData && body !== undefined) headers['Content-Type'] = 'application/json'
  if (auth) {
    const token = getStoredToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }

  let response: Response
  try {
    response = await fetch(`${REQUEST_BASE_URL}${path}`, {
      method,
      headers,
      credentials: 'include',
      body:
        body === undefined
          ? undefined
          : isFormData
            ? (body as FormData)
            : JSON.stringify(body),
    })
  } catch {
    throw new ApiError(API_ERROR_MESSAGES.networkError, 0)
  }

  const data = await parseResponseBody(response)
  if (!response.ok) {
    if (response.status === 401 && auth && unauthorizedHandler) {
      unauthorizedHandler()
    }
    throw new ApiError(
      getFriendlyErrorMessage(response.status, extractServerMessage(data) || undefined),
      response.status,
      data,
    )
  }

  return data as T
}
