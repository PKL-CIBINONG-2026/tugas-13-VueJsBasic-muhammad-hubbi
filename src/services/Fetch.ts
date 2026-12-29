import { baseUrl } from '../config/api'
import { getCookieEncrypted } from './Cookie'
import { decrypt, encrypt, getCryptoKey, isEncryptedPayload } from './Encrypt'

export async function fetchApi<T>(
  path: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET',
  body?: unknown,
): Promise<T> {
  const token = await getCookieEncrypted('token')
  const cryptoKey = await getCryptoKey()

  const headers: Record<string, string> = {
    Accept: 'application/json',
    Authorization: `Bearer ${token}`,
    'X-Requested-With': 'XMLHttpRequest',
  }

  let encryptedBody: string | undefined
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
    const encrypted = await encrypt(JSON.stringify(body), cryptoKey)
    encryptedBody = JSON.stringify(encrypted)
  }

  const response = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: encryptedBody,
    cache: 'no-store',
  })

  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.includes('application/json')) {
    throw new Error(`Server mengirim respons non-JSON (${response.status}).`)
  }

  const raw: unknown = await response.json().catch(() => null)
  let result: unknown = raw

  if (isEncryptedPayload(raw)) {
    result = JSON.parse(await decrypt(raw, cryptoKey)) as unknown
  }

  if (!response.ok) {
    const message =
      result && typeof result === 'object' && 'message' in result
        ? String(result.message)
        : `Request gagal (${response.status}).`
    throw new Error(message)
  }

  return result as T
}
