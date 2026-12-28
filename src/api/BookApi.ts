import { encryptedRequest } from '../services/Fetch'
import type {
  BookListResponse,
  BookPayload,
  BookResponse,
} from '../types/book'

export function getBooks(
  token: string,
  params: { page?: number; count?: number } = {},
): Promise<BookListResponse> {
  return encryptedRequest<BookListResponse>('/book', {
    token,
    query: {
      page: params.page,
      count: params.count,
    },
  })
}

export function getBook(token: string, id: number): Promise<BookResponse> {
  return encryptedRequest<BookResponse>(`/book/${id}`, {
    token,
  })
}

export function createBook(
  token: string,
  payload: BookPayload,
): Promise<BookResponse> {
  return encryptedRequest<BookResponse>('/book', {
    method: 'POST',
    token,
    body: payload,
  })
}

export function updateBook(
  token: string,
  id: number,
  payload: Partial<BookPayload>,
): Promise<BookResponse> {
  return encryptedRequest<BookResponse>(`/book/${id}`, {
    method: 'PUT',
    token,
    body: payload,
  })
}

export function patchBook(
  token: string,
  id: number,
  payload: Partial<BookPayload>,
): Promise<BookResponse> {
  return encryptedRequest<BookResponse>(`/book/${id}`, {
    method: 'PATCH',
    token,
    body: payload,
  })
}

export function deleteBook(
  token: string,
  id: number,
): Promise<{ message: string }> {
  return encryptedRequest<{ message: string }>(`/book/${id}`, {
    method: 'DELETE',
    token,
  })
}
