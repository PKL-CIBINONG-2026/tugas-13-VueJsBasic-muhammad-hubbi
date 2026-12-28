<script setup lang="ts">
import { computed, reactive, watch } from 'vue'
import type { ValidationErrors } from '../services/Fetch'
import type { Book, BookPayload, BookStatus } from '../types/book'
import type { Category } from '../types/category'

const props = defineProps<{
  open: boolean
  book: Book | null
  categories: Category[]
  submitting?: boolean
  error?: string | null
  fieldErrors?: ValidationErrors
}>()

const emit = defineEmits<{
  close: []
  submit: [payload: BookPayload]
}>()

const selectableCategories = computed(() => {
  const list = props.categories.filter(
    (category): category is Category & { id: number } => typeof category.id === 'number',
  )
  const bookCat = props.book?.category
  if (bookCat && typeof bookCat.id === 'number' && !list.some((item) => item.id === bookCat.id)) {
    return [{ ...bookCat, id: bookCat.id }, ...list]
  }
  return list
})

const form = reactive<{
  category_id: number | ''
  title: string
  description: string
  isbn: string
  stock: number
  pages: number
  published_year: number
  status: BookStatus
  cover_image: string
}>({
  category_id: '',
  title: '',
  description: '',
  isbn: '',
  stock: 0,
  pages: 1,
  published_year: new Date().getFullYear(),
  status: 'avilable',
  cover_image: '',
})

watch(
  () => [props.open, props.book] as const,
  ([isOpen, book]) => {
    if (!isOpen) return
    form.category_id = book?.category_id ?? selectableCategories.value[0]?.id ?? ''
    form.title = book?.title ?? ''
    form.description = book?.description ?? ''
    form.isbn = book?.isbn ?? ''
    form.stock = book?.stock ?? 0
    form.pages = book?.pages ?? 1
    form.published_year = Number(book?.published_year ?? new Date().getFullYear())
    form.status = book?.status ?? 'avilable'
    form.cover_image = book?.cover_image ?? ''
  },
  { immediate: true },
)

function handleSubmit() {
  if (form.category_id === '') return
  emit('submit', {
    category_id: Number(form.category_id),
    title: form.title.trim(),
    description: form.description.trim(),
    isbn: form.isbn.trim(),
    stock: Number(form.stock),
    pages: Number(form.pages),
    published_year: Number(form.published_year),
    status: form.status,
    cover_image: form.cover_image.trim(),
  })
}
</script>

<template>
  <div
    v-if="open"
    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"
    role="dialog"
    aria-modal="true"
    :aria-label="book ? 'Edit buku' : 'Tambah buku'"
    @keydown.esc="emit('close')"
  >
    <section class="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white text-slate-900 shadow-2xl">
      <div class="flex items-start justify-between border-b border-slate-100 px-5 py-4">
        <div>
          <h2 class="text-lg font-semibold">{{ book ? 'Edit buku' : 'Tambah buku' }}</h2>
          <p class="mt-1 text-sm text-slate-500">
            {{ book ? 'Perbarui informasi buku.' : 'Isi informasi buku yang ingin ditambahkan.' }}
          </p>
        </div>
        <button
          type="button"
          aria-label="Tutup dialog"
          class="rounded-lg px-2 py-1 text-xl text-slate-400 hover:bg-slate-100"
          @click="emit('close')"
        >
          ×
        </button>
      </div>

      <form class="grid gap-4 p-5 sm:grid-cols-2" @submit.prevent="handleSubmit">
        <p v-if="error" role="alert" class="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700 sm:col-span-2">
          {{ error }}
        </p>

        <p
          v-if="selectableCategories.length === 0"
          class="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800 sm:col-span-2"
        >
          Daftar ID kategori belum tersedia dari API. Tambahkan kategori terlebih dahulu atau pastikan GET /api/category mengembalikan kolom id.
        </p>

        <label class="grid gap-1.5 text-sm font-medium">
          Judul buku
          <input
            v-model="form.title"
            type="text"
            required
            maxlength="60"
            placeholder="Masukkan judul buku"
            class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
          <span v-if="fieldErrors?.title?.[0]" class="text-xs font-normal text-rose-600">
            {{ fieldErrors.title[0] }}
          </span>
        </label>

        <label class="grid gap-1.5 text-sm font-medium">
          Kategori
          <select
            v-model="form.category_id"
            required
            class="rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          >
            <option value="" disabled>Pilih kategori</option>
            <option v-for="category in selectableCategories" :key="category.id" :value="category.id">
              {{ category.name }}
            </option>
          </select>
          <span v-if="fieldErrors?.category_id?.[0]" class="text-xs font-normal text-rose-600">
            {{ fieldErrors.category_id[0] }}
          </span>
        </label>

        <label class="grid gap-1.5 text-sm font-medium">
          ISBN (11 karakter)
          <input
            v-model="form.isbn"
            type="text"
            required
            minlength="11"
            maxlength="11"
            placeholder="Contoh: 12345678901"
            class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
          <span v-if="fieldErrors?.isbn?.[0]" class="text-xs font-normal text-rose-600">
            {{ fieldErrors.isbn[0] }}
          </span>
        </label>

        <label class="grid gap-1.5 text-sm font-medium">
          Status
          <select
            v-model="form.status"
            required
            class="rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          >
            <option value="avilable">Tersedia</option>
            <option value="out_of_stock">Habis</option>
            <option value="archived">Diarsipkan</option>
          </select>
          <span v-if="fieldErrors?.status?.[0]" class="text-xs font-normal text-rose-600">
            {{ fieldErrors.status[0] }}
          </span>
        </label>

        <label class="grid gap-1.5 text-sm font-medium">
          Stok (0–255)
          <input
            v-model.number="form.stock"
            type="number"
            required
            min="0"
            max="255"
            class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
          <span v-if="fieldErrors?.stock?.[0]" class="text-xs font-normal text-rose-600">
            {{ fieldErrors.stock[0] }}
          </span>
        </label>

        <label class="grid gap-1.5 text-sm font-medium">
          Jumlah halaman
          <input
            v-model.number="form.pages"
            type="number"
            required
            min="1"
            class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
          <span v-if="fieldErrors?.pages?.[0]" class="text-xs font-normal text-rose-600">
            {{ fieldErrors.pages[0] }}
          </span>
        </label>

        <label class="grid gap-1.5 text-sm font-medium">
          Tahun terbit
          <input
            v-model.number="form.published_year"
            type="number"
            required
            min="1000"
            max="9999"
            class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
          <span v-if="fieldErrors?.published_year?.[0]" class="text-xs font-normal text-rose-600">
            {{ fieldErrors.published_year[0] }}
          </span>
        </label>

        <label class="grid gap-1.5 text-sm font-medium">
          URL gambar sampul
          <input
            v-model="form.cover_image"
            type="url"
            required
            maxlength="255"
            placeholder="https://example.com/cover.jpg"
            class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
          <span v-if="fieldErrors?.cover_image?.[0]" class="text-xs font-normal text-rose-600">
            {{ fieldErrors.cover_image[0] }}
          </span>
        </label>

        <label class="grid gap-1.5 text-sm font-medium sm:col-span-2">
          Deskripsi
          <textarea
            v-model="form.description"
            rows="3"
            required
            placeholder="Ringkasan atau deskripsi buku"
            class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
          <span v-if="fieldErrors?.description?.[0]" class="text-xs font-normal text-rose-600">
            {{ fieldErrors.description[0] }}
          </span>
        </label>

        <div class="mt-2 flex justify-end gap-2 sm:col-span-2">
          <button
            type="button"
            :disabled="submitting"
            class="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium hover:bg-slate-50 disabled:opacity-50"
            @click="emit('close')"
          >
            Batal
          </button>
          <button
            type="submit"
            :disabled="submitting || selectableCategories.length === 0"
            class="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {{ submitting ? 'Menyimpan...' : book ? 'Simpan perubahan' : 'Simpan buku' }}
          </button>
        </div>
      </form>
    </section>
  </div>
</template>
