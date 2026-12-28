import { baseUrl } from '../config/api'
import { decrypt, encrypt, getCryptoKey, isEncryptedPayload } from './Encrypt'

export type ValidationErrors = Record<string, string[]>

export class ApiError extends Error {
  status: number
  errors: ValidationErrors

  constructor(message: string, status: number, errors: ValidationErrors = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.errors = errors
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  token: string
  body?: unknown
  query?: Record<string, string | number | undefined>
}

export async function encryptedRequest<T>(endpoint: string, options: RequestOptions): Promise<T> {
  if (!baseUrl) {
    throw new Error('VITE_BACKEND_URL belum dikonfigurasi.')
  }

  const normalizedBase = baseUrl.replace(/\/$/, '')
  const normalizedPath = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
  const searchParams = new URLSearchParams()

  if (options.query) {
    for (const [key, value] of Object.entries(options.query)) {
      if (value !== undefined && value !== '') {
        searchParams.set(key, String(value))
      }
    }
  }

  const queryString = searchParams.toString()
  const url = `${normalizedBase}${normalizedPath}${queryString ? `?${queryString}` : ''}`
  const cryptoKey = await getCryptoKey()

  const headers: Record<string, string> = {
    Accept: 'application/json',
    Authorization: `Bearer ${options.token}`,
  }

  let encodedBody: string | undefined
  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json'
    const encryptedPayload = await encrypt(JSON.stringify(options.body), cryptoKey)
    encodedBody = JSON.stringify(encryptedPayload)
  }

  const response = await fetch(url, {
    method: options.method ?? 'GET',
    headers,
    body: encodedBody,
  })

  const rawBody: unknown = await response.json().catch(() => null)
  let result: unknown = rawBody

  if (isEncryptedPayload(rawBody)) {
    result = JSON.parse(await decrypt(rawBody, cryptoKey)) as unknown
  }

  if (!response.ok) {
    const parsed = result && typeof result === 'object' ? (result as Record<string, unknown>) : {}
    const message = typeof parsed.message === 'string' && parsed.message
      ? parsed.message
      : `Request gagal (${response.status}).`
    const errors = parsed.errors && typeof parsed.errors === 'object'
      ? (parsed.errors as ValidationErrors)
      : {}
    throw new ApiError(message, response.status, errors)
  }

  return result as T
}
