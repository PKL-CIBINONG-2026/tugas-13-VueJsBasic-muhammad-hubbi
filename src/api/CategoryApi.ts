import { fetchApi } from '../services/Fetch'
import type { CategoryForm, CategoryListResponse, CategoryResponse } from '../types/category'

export function getCategories(page = 1, count = 5) {
  return fetchApi<CategoryListResponse>(`/category?page=${page}&count=${count}`)
}

export function createCategory(data: CategoryForm) {
  return fetchApi<CategoryResponse>('/category', 'POST', data)
}

export function updateCategory(id: number, data: CategoryForm) {
  return fetchApi<CategoryResponse>(`/category/${id}`, 'PUT', data)
}

export function deleteCategory(id: number) {
  return fetchApi<{ message: string }>(`/category/${id}`, 'DELETE')
}
