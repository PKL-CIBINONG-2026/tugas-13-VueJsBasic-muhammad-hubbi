import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  createCategory as createCategoryApi,
  deleteCategory as deleteCategoryApi,
  getCategories,
  updateCategory as updateCategoryApi,
} from '../api/CategoryApi'
import type { Category, CategoryForm } from '../types/category'

export const useCategoryStore = defineStore('category', () => {
  const categories = ref<Category[]>([])
  const allCategories = ref<Category[]>([])
  const currentPage = ref(1)
  const lastPage = ref(1)
  const perPage = ref(5)
  const total = ref(0)
  const loading = ref(false)
  const saving = ref(false)
  const error = ref<string | null>(null)

  async function fetchCategories(page = 1, count = perPage.value) {
    loading.value = true
    error.value = null

    try {
      const response = await getCategories(page, count)
      categories.value = response.data.data
      currentPage.value = response.data.current_page
      lastPage.value = response.data.last_page
      perPage.value = response.data.per_page
      total.value = response.data.total
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Gagal memuat kategori.'
    } finally {
      loading.value = false
    }
  }

  async function setPerPage(count: number) {
    perPage.value = count
    await fetchCategories(1, count)
  }

  async function fetchAllCategories() {
    try {
      const response = await getCategories(1, 100)
      allCategories.value = response.data.data
    } catch {
      allCategories.value = categories.value
    }
  }

  async function createCategory(form: CategoryForm) {
    saving.value = true
    error.value = null

    try {
      await createCategoryApi(form)
      await fetchCategories(currentPage.value)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Gagal menambah kategori.'
      throw err
    } finally {
      saving.value = false
    }
  }

  async function updateCategory(id: number, form: CategoryForm) {
    saving.value = true
    error.value = null

    try {
      await updateCategoryApi(id, form)
      await fetchCategories(currentPage.value)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Gagal mengubah kategori.'
      throw err
    } finally {
      saving.value = false
    }
  }

  async function deleteCategory(id: number) {
    saving.value = true
    error.value = null

    try {
      await deleteCategoryApi(id)
      const nextPage = categories.value.length === 1 && currentPage.value > 1
        ? currentPage.value - 1
        : currentPage.value
      await fetchCategories(nextPage)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Gagal menghapus kategori.'
    } finally {
      saving.value = false
    }
  }

  return {
    categories,
    allCategories,
    currentPage,
    lastPage,
    perPage,
    total,
    loading,
    saving,
    error,
    fetchCategories,
    setPerPage,
    fetchAllCategories,
    createCategory,
    updateCategory,
    deleteCategory,
  }
})
