import { defineStore } from 'pinia'
import { ref } from 'vue'
import { loginRequest } from '../api/authApi'
import type { LoginCredentials } from '../types/auth'

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(null)
  const user = ref<{ name: string; email: string } | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function login(credentials: LoginCredentials) {
    loading.value = true
    error.value = null

    try {
      const response = await loginRequest(credentials)
      token.value = response.data.token
      user.value = { name: response.data.name, email: response.data.email }
      return response
    } catch (cause) {
      error.value = cause instanceof Error ? cause.message : 'Login gagal.'
      throw cause
    } finally {
      loading.value = false
    }
  }

  function logout() {
    token.value = null
    user.value = null
    error.value = null
  }

  return { token, user, loading, error, login, logout }
})
