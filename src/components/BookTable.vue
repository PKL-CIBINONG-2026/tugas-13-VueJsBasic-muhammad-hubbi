<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Book } from '../types/book'

const props = defineProps<{
  books: Book[]
  loading: boolean
  currentPage: number
  lastPage: number
  perPage: number
  total: number
}>()

const emit = defineEmits<{
  edit: [book:Book],
  delete: [book: Book],
  changePage: [page: number],
  changePerPage: [perPage:number]
}>();


const search = ref('');

const filteredBooks = computed(()=>{
  const keyword = search.value.trim().toLowerCase()
  if (!keyword) return props.books
  return props.books.filter((item)=>
    item.title.toLowerCase().includes(keyword) ||
    item.isbn.toLowerCase().includes(keyword) ||
    (item.category?.name ?? '').toLowerCase().includes(keyword),
  )
});

</script>

<template>
  <section class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-4">
      <h2 class="font-semibold">
        Daftar buku
        <span class="ml-1 text-sm font-normal text-slate-400">{{ total }} buku</span>
      </h2>
      <input v-model="search" type="search" placeholder="Cari judul, ISBN, atau kategori..."
        class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm sm:w-64" />
    </div>

    <p v-if="loading" class="p-8 text-center text-sm text-slate-500">Memuat data...</p>
    <p v-else-if="filteredBooks.length === 0" class="p-8 text-center text-sm text-slate-500">
      Belum ada data buku.
    </p>

    <div v-else class="overflow-x-auto">
      <table class="w-full text-left text-sm">
        <thead class="bg-slate-50 text-xs uppercase text-slate-500">
          <tr>
            <th class="px-5 py-3 font-semibold">Judul buku</th>
            <th class="px-5 py-3 font-semibold">Kategori</th>
            <th class="px-5 py-3 font-semibold">ISBN</th>
            <th class="px-5 py-3 font-semibold">Stok</th>
            <th class="px-5 py-3 font-semibold">Tahun</th>
            <th class="px-5 py-3 font-semibold">Status</th>
            <th class="px-5 py-3 text-right font-semibold">Aksi</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr v-for="book in filteredBooks" :key="book.id">
            <td class="px-5 py-4 font-medium">{{ book.title }}</td>
            <td class="px-5 py-4 text-slate-600">{{ book.category?.name ?? '-' }}</td>
            <td class="px-5 py-4 text-slate-600">{{ book.isbn }}</td>
            <td class="px-5 py-4 text-slate-600">{{ book.stock }}</td>
            <td class="px-5 py-4 text-slate-600">{{ book.published_year }}</td>
            <td class="px-5 py-4 text-slate-600">{{ book.status }}</td>
            <td class="px-5 py-4 text-right whitespace-nowrap">
              <button type="button" class="mr-3 font-medium text-indigo-600 hover:underline text-2xl"
                @click="emit('edit', book)">
                <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                  <path d="M0 0h24v24H0z" fill="none" />
                  <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
                    <path
                      d="m16.475 5.408l2.117 2.117m-.756-3.982L12.109 9.27a2.1 2.1 0 0 0-.58 1.082L11 13l2.648-.53c.41-.082.786-.283 1.082-.579l5.727-5.727a1.853 1.853 0 1 0-2.621-2.621" />
                    <path d="M19 15v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3" />
                  </g>
                </svg>

              </button>
              <button type="button" class="font-medium text-rose-600 hover:underline text-2xl" @click="emit('delete', book)">
                <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                  <path d="M0 0h24v24H0z" fill="none" />
                  <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                    stroke-width="2"
                    d="M4 6h16l-1.58 14.22A2 2 0 0 1 16.432 22H7.568a2 2 0 0 1-1.988-1.78zm3.345-2.853A2 2 0 0 1 9.154 2h5.692a2 2 0 0 1 1.81 1.147L18 6H6zM2 6h20m-12 5v5m4-5v5" />
                </svg>

              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div
      class="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
      <div class="flex items-center gap-3">
        <span>Halaman {{ currentPage }} dari {{ lastPage }} (Total {{ total }})</span>
        <label class="flex items-center gap-1.5">
          <span>Tampilkan</span>
          <select :value="perPage" class="rounded border border-slate-300 bg-white px-2 py-1 text-slate-700"
            @change="emit('changePerPage', Number(($event.target as HTMLSelectElement).value))">
            <option :value="5">5</option>
            <option :value="10">10</option>
            <option :value="25">25</option>
            <option :value="50">50</option>
          </select>
        </label>
      </div>
      <div v-if="lastPage > 1" class="flex gap-2">
        <button type="button" :disabled="currentPage <= 1"
          class="rounded border border-slate-300 px-3 py-1 disabled:opacity-40"
          @click="emit('changePage', currentPage - 1)">
          Sebelumnya
        </button>
        <button type="button" :disabled="currentPage >= lastPage"
          class="rounded border border-slate-300 px-3 py-1 disabled:opacity-40"
          @click="emit('changePage', currentPage + 1)">
          Berikutnya
        </button>
      </div>
    </div>
  </section>
</template>
