import type { Category } from './category'
import type { PaginatedData } from './pagination'

export type { PaginatedData } from './pagination'

export type BookStatus = 'avilable' | 'out_of_stock' | 'archived'

export interface Book {
  id: number
  category_id: number
  title: string
  slug: string
  description: string
  isbn: string
  stock: number
  pages: number
  published_year: number | string
  status: BookStatus
  cover_image: string
  category?: Category
}

export interface BookPayload {
  category_id: number
  title: string
  description: string
  isbn: string
  stock: number
  pages: number
  published_year: number
  status: BookStatus
  cover_image: string
}

export interface BookListResponse {
  message: string
  data: PaginatedData<Book>
}

export interface BookResponse {
  message: string
  data: Book
}
