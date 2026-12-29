import { fetchApi } from '../services/Fetch'
import type { BookForm, BookListResponse, BookResponse } from '../types/book'

export function getBooks(page = 1, count = 5) {
  return fetchApi<BookListResponse>(`/book?page=${page}&count=${count}`)
}

export function createBook(data: BookForm) {
  return fetchApi<BookResponse>('/book', 'POST', data)
}

export function updateBook(id: number, data: BookForm) {
  return fetchApi<BookResponse>(`/book/${id}`, 'PUT', data)
}

export function deleteBook(id: number) {
  return fetchApi<{ message: string }>(`/book/${id}`, 'DELETE')
}
