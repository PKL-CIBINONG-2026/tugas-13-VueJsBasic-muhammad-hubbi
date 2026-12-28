import type { PaginatedData } from './pagination'

export type { PaginatedData, PaginationLink } from './pagination'

export interface Category {
  id?: number
  name: string
  slug: string
  description: string | null
}

export interface CategoryPayload {
  name: string
  description: string
}

export interface CategoryListResponse {
  message: string
  data: PaginatedData<Category>
}

export interface CategoryResponse {
  message: string
  data: Category
}
