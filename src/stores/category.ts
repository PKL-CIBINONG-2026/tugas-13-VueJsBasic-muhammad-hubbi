import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import {
  createCategory as createCategoryApi,
  deleteCategory as deleteCategoryApi,
  getCategories,
  updateCategory as updateCategoryApi,
} from '../api/CategoryApi'
import { getCookieEncrypted } from '../services/Cookie'
import { ApiError, type ValidationErrors } from '../services/Fetch'
import type { Category, CategoryPayload, PaginatedData } from '../types/category'

export const useCategoryStore = defineStore('category', () => {
  const pageData = ref<PaginatedData<Category> | null>(null)
  const rawAllCategories = ref<Category[]>([])
  const idBySlug = ref<Record<string, number>>({})
  const loading = ref(false)
  const submitting = ref(false)
  const error = ref<string | null>(null)
  const formError = ref<string | null>(null)
  const fieldErrors = ref<ValidationErrors>({})

  const categories = computed(() =>
    (pageData.value?.data ?? []).map((item) => ({
      ...item,
      id: item.id ?? idBySlug.value[item.slug],
    })),
  )

  const allCategories = computed(() =>
    rawAllCategories.value.map((item) => ({
      ...item,
      id: item.id ?? idBySlug.value[item.slug],
    })),
  )

  function rememberCategoryIds(items: Category[]) {
    for (const item of items) {
      if (typeof item.id === 'number' && item.slug) {
        idBySlug.value[item.slug] = item.id
      }
    }
  }

  function clearFormErrors() {
    formError.value = null
    fieldErrors.value = {}
  }

  function captureError(cause: unknown, fallback: string): string {
    if (cause instanceof ApiError) {
      fieldErrors.value = cause.errors
      formError.value = cause.message
      return cause.message
    }
    const message = cause instanceof Error ? cause.message : fallback
    formError.value = message
    return message
  }

  async function fetchCategories(page = 1, count = 5) {
    loading.value = true
    error.value = null

    try {
      const token = await getCookieEncrypted('token')
      const response = await getCategories(token, { page, count })
      rememberCategoryIds(response.data.data)
      pageData.value = response.data
    } catch (cause) {
      error.value = cause instanceof Error ? cause.message : 'Gagal mengambil data kategori.'
    } finally {
      loading.value = false
    }
  }

  async function fetchCategoryOptions() {
    try {
      const token = await getCookieEncrypted('token')
      const response = await getCategories(token, { page: 1, count: 100 })
      rememberCategoryIds(response.data.data)
      rawAllCategories.value = response.data.data
    } catch {
      rawAllCategories.value = categories.value
    }
  }

  async function createCategory(payload: CategoryPayload) {
    submitting.value = true
    clearFormErrors()

    try {
      const token = await getCookieEncrypted('token')
      const response = await createCategoryApi(token, payload)
      rememberCategoryIds([response.data])
      await fetchCategories(pageData.value?.current_page ?? 1, pageData.value?.per_page ?? 5)
      return response.data
    } catch (cause) {
      captureError(cause, 'Gagal menambahkan kategori.')
      throw cause
    } finally {
      submitting.value = false
    }
  }

  async function updateCategory(id: number | undefined, payload: Partial<CategoryPayload>) {
    submitting.value = true
    clearFormErrors()

    try {
      if (typeof id !== 'number') {
        throw new Error('ID kategori tidak tersedia dari API (GET /api/category tidak mengembalikan id).')
      }
      const token = await getCookieEncrypted('token')
      const response = await updateCategoryApi(token, id, payload)
      rememberCategoryIds([response.data])
      await fetchCategories(pageData.value?.current_page ?? 1, pageData.value?.per_page ?? 5)
      return response.data
    } catch (cause) {
      captureError(cause, 'Gagal memperbarui kategori.')
      throw cause
    } finally {
      submitting.value = false
    }
  }

  async function deleteCategory(category: Category) {
    submitting.value = true
    error.value = null

    try {
      const targetId = category.id ?? idBySlug.value[category.slug]
      if (typeof targetId !== 'number') {
        throw new Error('ID kategori tidak tersedia dari API (GET /api/category tidak mengembalikan id).')
      }
      const token = await getCookieEncrypted('token')
      await deleteCategoryApi(token, targetId)

      const currentPage = pageData.value?.current_page ?? 1
      const itemCount = pageData.value?.data.length ?? 0
      const nextPage = itemCount <= 1 && currentPage > 1 ? currentPage - 1 : currentPage
      await fetchCategories(nextPage, pageData.value?.per_page ?? 5)
    } catch (cause) {
      error.value = cause instanceof Error ? cause.message : 'Gagal menghapus kategori.'
      throw cause
    } finally {
      submitting.value = false
    }
  }

  return {
    pageData,
    categories,
    allCategories,
    loading,
    submitting,
    error,
    formError,
    fieldErrors,
    rememberCategoryIds,
    clearFormErrors,
    fetchCategories,
    fetchCategoryOptions,
    createCategory,
    updateCategory,
    deleteCategory,
  }
})
