<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Book, BookStatus } from '../types/book'
import type { PaginatedData } from '../types/pagination'
import PaginationBar from './PaginationBar.vue'

const props = defineProps<{
  books: Book[]
  pageData: PaginatedData<Book> | null
  loading: boolean
  error: string | null
}>()

const emit = defineEmits<{
  edit: [book: Book]
  delete: [book: Book]
  changePage: [page: number]
  retry: []
}>()

const search = ref('')

const statusLabel: Record<BookStatus, string> = {
  avilable: 'Tersedia',
  out_of_stock: 'Habis',
  archived: 'Diarsipkan',
}

const statusClass: Record<BookStatus, string> = {
  avilable: 'bg-emerald-50 text-emerald-700',
  out_of_stock: 'bg-amber-50 text-amber-700',
  archived: 'bg-slate-100 text-slate-600',
}

const filteredBooks = computed(() => {
  const query = search.value.trim().toLowerCase()
  if (!query) return props.books
  return props.books.filter((book) => {
    const title = book.title.toLowerCase()
    const isbn = book.isbn.toLowerCase()
    const categoryName = (book.category?.name ?? '').toLowerCase()
    return title.includes(query) || isbn.includes(query) || categoryName.includes(query)
  })
})
</script>

<template>
  <section class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm" aria-label="Daftar buku">
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-4">
      <h2 class="font-semibold">
        Daftar buku
        <span class="ml-1 text-sm font-normal text-slate-400">
          {{ pageData?.total ?? filteredBooks.length }} buku
        </span>
      </h2>
      <input
        v-model="search"
        type="search"
        aria-label="Cari buku"
        placeholder="Cari judul, ISBN, atau kategori..."
        class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:w-64"
      />
    </div>

    <div v-if="error" class="flex items-center justify-between gap-4 border-b border-rose-100 bg-rose-50 px-5 py-3 text-sm text-rose-700">
      <span>{{ error }}</span>
      <button type="button" class="font-semibold underline" @click="emit('retry')">Coba lagi</button>
    </div>

    <div v-if="loading" class="px-5 py-10 text-center text-sm text-slate-500">
      Memuat data buku...
    </div>

    <div v-else-if="filteredBooks.length === 0" class="px-5 py-10 text-center text-sm text-slate-500">
      {{ search ? 'Buku yang cocok tidak ditemukan.' : 'Belum ada data buku.' }}
    </div>

    <div v-else class="overflow-x-auto">
      <table class="w-full text-left text-sm">
        <thead class="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th class="px-5 py-3 font-semibold">Buku</th>
            <th class="px-5 py-3 font-semibold">Kategori</th>
            <th class="px-5 py-3 font-semibold">ISBN</th>
            <th class="px-5 py-3 font-semibold">Stok</th>
            <th class="px-5 py-3 font-semibold">Detail</th>
            <th class="px-5 py-3 font-semibold">Status</th>
            <th class="px-5 py-3 text-right font-semibold">Aksi</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr v-for="book in filteredBooks" :key="book.id">
            <td class="px-5 py-4">
              <div class="flex items-center gap-3">
                <img
                  v-if="book.cover_image"
                  :src="book.cover_image"
                  :alt="book.title"
                  class="h-12 w-9 shrink-0 rounded object-cover bg-slate-100"
                />
                <div class="min-w-0">
                  <p class="font-medium text-slate-900">{{ book.title }}</p>
                  <p class="max-w-xs truncate text-xs text-slate-500">{{ book.description }}</p>
                </div>
              </div>
            </td>
            <td class="px-5 py-4">
              <span class="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">
                {{ book.category?.name ?? `#${book.category_id}` }}
              </span>
            </td>
            <td class="px-5 py-4 font-mono text-xs text-slate-600">{{ book.isbn }}</td>
            <td class="px-5 py-4 text-slate-700">{{ book.stock }}</td>
            <td class="px-5 py-4 text-xs text-slate-500">
              {{ book.pages }} hlm • {{ book.published_year }}
            </td>
            <td class="px-5 py-4">
              <span
                class="rounded-full px-2.5 py-1 text-xs font-medium"
                :class="statusClass[book.status] ?? 'bg-slate-100 text-slate-600'"
              >
                {{ statusLabel[book.status] ?? book.status }}
              </span>
            </td>
            <td class="px-5 py-4 text-right whitespace-nowrap">
              <button
                type="button"
                class="mr-3 font-medium text-indigo-600 hover:underline"
                @click="emit('edit', book)"
              >
                Edit
              </button>
              <button
                type="button"
                class="font-medium text-rose-600 hover:underline"
                @click="emit('delete', book)"
              >
                Hapus
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <PaginationBar
      v-if="pageData"
      :current-page="pageData.current_page"
      :last-page="pageData.last_page"
      :from="pageData.from"
      :to="pageData.to"
      :total="pageData.total"
      label="buku"
      @change-page="emit('changePage', $event)"
    />
  </section>
</template>
