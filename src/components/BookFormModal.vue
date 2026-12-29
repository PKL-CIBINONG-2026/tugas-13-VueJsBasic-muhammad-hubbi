<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Book, BookForm, BookStatus } from '../types/book'
import type { Category } from '../types/category'

const props = defineProps<{
  open: boolean
  book: Book | null
  categories: Category[]
  saving: boolean
  error: string | null
}>()

const emit = defineEmits<{
  close: []
  submit: [form: BookForm]
}>()

const categoryId = ref<number | ''>('')
const title = ref('')
const description = ref('')
const isbn = ref('')
const stock = ref(0)
const pages = ref(1)
const publishedYear = ref(2026)
const status = ref<BookStatus>('avilable')
const coverImage = ref('')

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      categoryId.value = props.book?.category_id ?? props.categories[0]?.id ?? ''
      title.value = props.book?.title ?? ''
      description.value = props.book?.description ?? ''
      isbn.value = props.book?.isbn ?? ''
      stock.value = props.book?.stock ?? 0
      pages.value = props.book?.pages ?? 1
      publishedYear.value = Number(props.book?.published_year ?? 2026)
      status.value = props.book?.status ?? 'avilable'
      coverImage.value = props.book?.cover_image ?? ''
    }
  },
)

function submitForm() {
  emit('submit', {
    category_id: categoryId.value,
    title: title.value,
    description: description.value,
    isbn: isbn.value,
    stock: Number(stock.value),
    pages: Number(pages.value),
    published_year: Number(publishedYear.value),
    status: status.value,
    cover_image: coverImage.value,
  })
}
</script>

<template>
  <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
    <section class="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-xl">
      <div class="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <h2 class="text-lg font-semibold">
          {{ book ? 'Edit buku' : 'Tambah buku' }}
        </h2>
        <button type="button" class="rounded px-2 py-1 text-slate-400 hover:bg-slate-100" @click="emit('close')">
          ×
        </button>
      </div>

      <form class="grid gap-4 p-5 sm:grid-cols-2" @submit.prevent="submitForm">
        <p v-if="error" class="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700 sm:col-span-2">
          {{ error }}
        </p>

        <label class="grid gap-1.5 text-sm font-medium">
          Judul buku
          <input
            v-model="title"
            type="text"
            required
            maxlength="60"
            placeholder="Masukkan judul buku"
            class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500"
          />
        </label>

        <label class="grid gap-1.5 text-sm font-medium">
          Kategori
          <select
            v-model="categoryId"
            required
            class="rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-indigo-500"
          >
            <option value="" disabled>Pilih kategori</option>
            <option v-for="category in categories" :key="category.id" :value="category.id">
              {{ category.name }}
            </option>
          </select>
        </label>

        <label class="grid gap-1.5 text-sm font-medium">
          ISBN (11 karakter)
          <input
            v-model="isbn"
            type="text"
            required
            minlength="11"
            maxlength="11"
            placeholder="12345678901"
            class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500"
          />
        </label>

        <label class="grid gap-1.5 text-sm font-medium">
          Status
          <select
            v-model="status"
            required
            class="rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-indigo-500"
          >
            <option value="avilable">Tersedia</option>
            <option value="out_of_stock">Habis</option>
            <option value="archived">Diarsipkan</option>
          </select>
        </label>

        <label class="grid gap-1.5 text-sm font-medium">
          Stok
          <input
            v-model.number="stock"
            type="number"
            required
            min="0"
            max="255"
            class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500"
          />
        </label>

        <label class="grid gap-1.5 text-sm font-medium">
          Jumlah halaman
          <input
            v-model.number="pages"
            type="number"
            required
            min="1"
            class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500"
          />
        </label>

        <label class="grid gap-1.5 text-sm font-medium">
          Tahun terbit
          <input
            v-model.number="publishedYear"
            type="number"
            required
            min="1000"
            max="9999"
            class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500"
          />
        </label>

        <label class="grid gap-1.5 text-sm font-medium">
          URL sampul
          <input
            v-model="coverImage"
            type="url"
            required
            maxlength="255"
            placeholder="https://example.com/cover.jpg"
            class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500"
          />
        </label>

        <label class="grid gap-1.5 text-sm font-medium sm:col-span-2">
          Deskripsi
          <textarea
            v-model="description"
            rows="3"
            required
            placeholder="Deskripsi singkat buku"
            class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500"
          />
        </label>

        <div class="flex justify-end gap-2 pt-2 sm:col-span-2">
          <button
            type="button"
            class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50"
            @click="emit('close')"
          >
            Batal
          </button>
          <button
            type="submit"
            :disabled="saving"
            class="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {{ saving ? 'Menyimpan...' : 'Simpan' }}
          </button>
        </div>
      </form>
    </section>
  </div>
</template>
