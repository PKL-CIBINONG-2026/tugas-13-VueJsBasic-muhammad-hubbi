import { baseUrl } from '../config/api'
import { decrypt, encrypt, getCryptoKey, isEncryptedPayload } from '../services/Encrypt'
import type { LoginCredentials, LoginResponse } from '../types/auth'


export async function loginRequest(credentials: LoginCredentials): Promise<LoginResponse> {
  if (!baseUrl) throw new Error('VITE_BACKEND_URL belum dikonfigurasi.')

  const cryptoKey = await getCryptoKey()
  const encrypted = await encrypt(JSON.stringify(credentials), cryptoKey)
  const response = await fetch(`${baseUrl.replace(/\/$/, '')}/login`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(encrypted),
  })

  const body: unknown = await response.json().catch(() => null)
  let result: unknown = body

  if (isEncryptedPayload(body)) {
    result = JSON.parse(await decrypt(body, cryptoKey)) as unknown
  }

  if (!response.ok) {
    const message = result && typeof result === 'object' && 'message' in result
      ? String(result.message)
      : `Request gagal (${response.status}).`
    throw new Error(message)
  }

  if (!result || typeof result !== 'object' || !('data' in result)) {
    throw new Error('Format respons login dari server tidak valid.')
  }

  const login = result as LoginResponse
  if (typeof login.data?.token !== 'string' || !login.data.token) {
    throw new Error('Token tidak ditemukan pada respons login.')
  }

  return login
}
export async function checkAuth(token: string) {
  const response = await fetch(`${baseUrl}/user`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${token}`
    }
  })

  if (response.status === 401) {
    return false
  }

  if (!response.ok) {
    throw new Error('Gagal memvalidasi autentikasi')
  }

  return true
}