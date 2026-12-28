<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import BookFormModal from '../components/BookFormModal.vue'
import BookTable from '../components/BookTable.vue'
import ConfirmDeleteModal from '../components/ConfirmDeleteModal.vue'
import { useBookStore } from '../stores/book'
import { useCategoryStore } from '../stores/category'
import type { Book, BookPayload } from '../types/book'

const bookStore = useBookStore()
const categoryStore = useCategoryStore()

const { books, pageData, loading, submitting, error, formError, fieldErrors } =
  storeToRefs(bookStore)
const { allCategories } = storeToRefs(categoryStore)

const isFormOpen = ref(false)
const editingBook = ref<Book | null>(null)
const deletingBook = ref<Book | null>(null)

onMounted(async () => {
  await Promise.all([
    bookStore.fetchBooks(),
    categoryStore.fetchCategoryOptions(),
  ])
})

function openCreateModal() {
  bookStore.clearFormErrors()
  editingBook.value = null
  isFormOpen.value = true
}

function openEditModal(book: Book) {
  bookStore.clearFormErrors()
  editingBook.value = book
  isFormOpen.value = true
}

function closeFormModal() {
  isFormOpen.value = false
  editingBook.value = null
}

async function handleSubmit(payload: BookPayload) {
  try {
    if (editingBook.value) {
      await bookStore.updateBook(editingBook.value.id, payload)
    } else {
      await bookStore.createBook(payload)
    }
    closeFormModal()
  } catch {
    // Error ditangani di store agar tetap tampil di modal.
  }
}

async function confirmDelete() {
  if (!deletingBook.value) return
  try {
    await bookStore.deleteBook(deletingBook.value.id)
    deletingBook.value = null
  } catch {
    deletingBook.value = null
  }
}
</script>

<template>
  <main class="min-w-0 flex-1 p-5 text-slate-900 sm:p-8 lg:p-10">
    <div class="mx-auto max-w-6xl">
      <header class="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p class="mb-1 text-sm text-slate-500">Koleksi / Buku</p>
          <h1 class="text-2xl font-bold tracking-tight sm:text-3xl">Buku</h1>
          <p class="mt-2 text-sm text-slate-500">Kelola informasi buku dalam perpustakaan Anda.</p>
        </div>
        <button
          type="button"
          class="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
          @click="openCreateModal"
        >
          Tambah buku
        </button>
      </header>

      <BookTable
        :books="books"
        :page-data="pageData"
        :loading="loading"
        :error="error"
        @edit="openEditModal"
        @delete="deletingBook = $event"
        @change-page="bookStore.fetchBooks($event)"
        @retry="bookStore.fetchBooks(pageData?.current_page ?? 1)"
      />

      <BookFormModal
        :open="isFormOpen"
        :book="editingBook"
        :categories="allCategories"
        :submitting="submitting"
        :error="formError"
        :field-errors="fieldErrors"
        @close="closeFormModal"
        @submit="handleSubmit"
      />

      <ConfirmDeleteModal
        :open="Boolean(deletingBook)"
        title="Hapus buku"
        :message="`Apakah Anda yakin ingin menghapus buku '${deletingBook?.title ?? ''}'?`"
        :loading="submitting"
        @close="deletingBook = null"
        @confirm="confirmDelete"
      />
    </div>
  </main>
</template>
