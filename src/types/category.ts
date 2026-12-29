export interface Category {
  id: number
  name: string
  slug: string
  description: string | null
}

export interface CategoryForm {
  name: string
  description: string
}

export interface PaginationLink {
  url: string | null
  label: string
  page: number | null
  active: boolean
}

export interface PaginatedData<T> {
  current_page: number
  data: T[]
  first_page_url: string
  from: number | null
  last_page: number
  last_page_url: string
  links: PaginationLink[]
  next_page_url: string | null
  path: string
  per_page: number
  prev_page_url: string | null
  to: number | null
  total: number
}

export interface CategoryListResponse {
  message: string
  data: PaginatedData<Category>
}

export interface CategoryResponse {
  message: string
  data: Category
}
