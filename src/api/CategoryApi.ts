import { encryptedRequest } from '../services/Fetch'
import type {
  CategoryListResponse,
  CategoryPayload,
  CategoryResponse,
} from '../types/category'

export function getCategories(
  token: string,
  params: { page?: number; count?: number } = {},
): Promise<CategoryListResponse> {
  return encryptedRequest<CategoryListResponse>('/category', {
    token,
    query: {
      page: params.page,
      count: params.count,
    },
  })
}

export function getCategory(token: string, id: number): Promise<CategoryResponse> {
  return encryptedRequest<CategoryResponse>(`/category/${id}`, {
    token,
  })
}

export function createCategory(
  token: string,
  payload: CategoryPayload,
): Promise<CategoryResponse> {
  return encryptedRequest<CategoryResponse>('/category', {
    method: 'POST',
    token,
    body: payload,
  })
}

export function updateCategory(
  token: string,
  id: number,
  payload: Partial<CategoryPayload>,
): Promise<CategoryResponse> {
  return encryptedRequest<CategoryResponse>(`/category/${id}`, {
    method: 'PUT',
    token,
    body: payload,
  })
}

export function patchCategory(
  token: string,
  id: number,
  payload: Partial<CategoryPayload>,
): Promise<CategoryResponse> {
  return encryptedRequest<CategoryResponse>(`/category/${id}`, {
    method: 'PATCH',
    token,
    body: payload,
  })
}

export function deleteCategory(
  token: string,
  id: number,
): Promise<{ message: string }> {
  return encryptedRequest<{ message: string }>(`/category/${id}`, {
    method: 'DELETE',
    token,
  })
}
