import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import {
  createBook as createBookApi,
  deleteBook as deleteBookApi,
  getBooks,
  updateBook as updateBookApi,
} from '../api/BookApi'
import { getCookieEncrypted } from '../services/Cookie'
import { ApiError, type ValidationErrors } from '../services/Fetch'
import type { Book, BookPayload, PaginatedData } from '../types/book'
import { useCategoryStore } from './category'

export const useBookStore = defineStore('book', () => {
  const pageData = ref<PaginatedData<Book> | null>(null)
  const loading = ref(false)
  const submitting = ref(false)
  const error = ref<string | null>(null)
  const formError = ref<string | null>(null)
  const fieldErrors = ref<ValidationErrors>({})

  const books = computed(() => pageData.value?.data ?? [])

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

  async function fetchBooks(page = 1, count = 5) {
    loading.value = true
    error.value = null

    try {
      const token = await getCookieEncrypted('token')
      const response = await getBooks(token, { page, count })
      pageData.value = response.data

      const categoryStore = useCategoryStore()
      const embeddedCategories = response.data.data
        .map((book) => book.category)
        .filter((cat): cat is NonNullable<Book['category']> => Boolean(cat))
      if (embeddedCategories.length > 0) {
        categoryStore.rememberCategoryIds(embeddedCategories)
      }
    } catch (cause) {
      error.value = cause instanceof Error ? cause.message : 'Gagal mengambil data buku.'
    } finally {
      loading.value = false
    }
  }

  async function createBook(payload: BookPayload) {
    submitting.value = true
    clearFormErrors()

    try {
      const token = await getCookieEncrypted('token')
      const response = await createBookApi(token, payload)
      await fetchBooks(pageData.value?.current_page ?? 1, pageData.value?.per_page ?? 5)
      return response.data
    } catch (cause) {
      captureError(cause, 'Gagal menambahkan buku.')
      throw cause
    } finally {
      submitting.value = false
    }
  }

  async function updateBook(id: number, payload: Partial<BookPayload>) {
    submitting.value = true
    clearFormErrors()

    try {
      const token = await getCookieEncrypted('token')
      const response = await updateBookApi(token, id, payload)
      await fetchBooks(pageData.value?.current_page ?? 1, pageData.value?.per_page ?? 5)
      return response.data
    } catch (cause) {
      captureError(cause, 'Gagal memperbarui buku.')
      throw cause
    } finally {
      submitting.value = false
    }
  }

  async function deleteBook(id: number) {
    submitting.value = true
    error.value = null

    try {
      const token = await getCookieEncrypted('token')
      await deleteBookApi(token, id)

      const currentPage = pageData.value?.current_page ?? 1
      const itemCount = pageData.value?.data.length ?? 0
      const nextPage = itemCount <= 1 && currentPage > 1 ? currentPage - 1 : currentPage
      await fetchBooks(nextPage, pageData.value?.per_page ?? 5)
    } catch (cause) {
      error.value = cause instanceof Error ? cause.message : 'Gagal menghapus buku.'
      throw cause
    } finally {
      submitting.value = false
    }
  }

  return {
    pageData,
    books,
    loading,
    submitting,
    error,
    formError,
    fieldErrors,
    clearFormErrors,
    fetchBooks,
    createBook,
    updateBook,
    deleteBook,
  }
})
