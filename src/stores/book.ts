import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  createBook as createBookApi,
  deleteBook as deleteBookApi,
  getBooks,
  updateBook as updateBookApi,
} from '../api/BookApi'
import type { Book, BookForm } from '../types/book'

export const useBookStore = defineStore('book', () => {
  const books = ref<Book[]>([])
  const currentPage = ref(1)
  const lastPage = ref(1)
  const perPage = ref(5)
  const total = ref(0)
  const loading = ref(false)
  const saving = ref(false)
  const error = ref<string | null>(null)

  async function fetchBooks(page = 1, count = perPage.value) {
    loading.value = true
    error.value = null

    try {
      const response = await getBooks(page, count)
      books.value = response.data.data
      currentPage.value = response.data.current_page
      lastPage.value = response.data.last_page
      perPage.value = response.data.per_page
      total.value = response.data.total
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Gagal memuat buku.'
    } finally {
      loading.value = false
    }
  }

  async function setPerPage(count: number) {
    perPage.value = count
    await fetchBooks(1, count)
  }

  async function createBook(form: BookForm) {
    saving.value = true
    error.value = null

    try {
      await createBookApi(form)
      await fetchBooks(currentPage.value)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Gagal menambah buku.'
      throw err
    } finally {
      saving.value = false
    }
  }

  async function updateBook(id: number, form: BookForm) {
    saving.value = true
    error.value = null

    try {
      await updateBookApi(id, form)
      await fetchBooks(currentPage.value)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Gagal mengubah buku.'
      throw err
    } finally {
      saving.value = false
    }
  }

  async function deleteBook(id: number) {
    saving.value = true
    error.value = null

    try {
      await deleteBookApi(id)
      const nextPage = books.value.length === 1 && currentPage.value > 1
        ? currentPage.value - 1
        : currentPage.value
      await fetchBooks(nextPage)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Gagal menghapus buku.'
    } finally {
      saving.value = false
    }
  }

  return {
    books,
    currentPage,
    lastPage,
    perPage,
    total,
    loading,
    saving,
    error,
    fetchBooks,
    setPerPage,
    createBook,
    updateBook,
    deleteBook,
  }
})
