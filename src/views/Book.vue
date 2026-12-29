<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import BookFormModal from '../components/BookFormModal.vue'
import BookTable from '../components/BookTable.vue'
import { useBookStore } from '../stores/book'
import { useCategoryStore } from '../stores/category'
import type { Book, BookForm } from '../types/book'

const bookStore = useBookStore()
const categoryStore = useCategoryStore()

const { books, currentPage, lastPage, perPage, total, loading, saving, error } =
  storeToRefs(bookStore)
const { allCategories } = storeToRefs(categoryStore)

const isModalOpen = ref(false)
const selectedBook = ref<Book | null>(null)

onMounted(() => {
  bookStore.fetchBooks()
  categoryStore.fetchAllCategories()
})

function openAddModal() {
  bookStore.error = null
  selectedBook.value = null
  isModalOpen.value = true
}

function openEditModal(book: Book) {
  bookStore.error = null
  selectedBook.value = book
  isModalOpen.value = true
}

async function handleSave(form: BookForm) {
  try {
    if (selectedBook.value) {
      await bookStore.updateBook(selectedBook.value.id, form)
    } else {
      await bookStore.createBook(form)
    }
    isModalOpen.value = false
  } catch {
  }
}

async function handleDelete(book: Book) {
  if (!window.confirm(`Hapus buku "${book.title}"?`)) return
  await bookStore.deleteBook(book.id)
}
</script>

<template>
  <main class="min-w-0 flex-1 p-5 text-slate-900 sm:p-8 lg:p-10">
    <div class="mx-auto max-w-6xl">
      <header class="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 class="text-2xl font-bold sm:text-3xl">Buku</h1>
        <button
          type="button"
          class="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          @click="openAddModal"
        >
          Tambah buku
        </button>
      </header>

      <p v-if="error && !isModalOpen" class="mb-4 rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700">
        {{ error }}
      </p>

      <BookTable
        :books="books"
        :loading="loading"
        :current-page="currentPage"
        :last-page="lastPage"
        :per-page="perPage"
        :total="total"
        @edit="openEditModal"
        @delete="handleDelete"
        @change-page="bookStore.fetchBooks"
        @change-per-page="bookStore.setPerPage"
      />

      <BookFormModal
        :open="isModalOpen"
        :book="selectedBook"
        :categories="allCategories"
        :saving="saving"
        :error="error"
        @close="isModalOpen = false"
        @submit="handleSave"
      />
    </div>
  </main>
</template>
