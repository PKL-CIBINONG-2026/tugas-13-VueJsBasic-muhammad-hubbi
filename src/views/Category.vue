<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import CategoryFormModal from '../components/CategoryFormModal.vue'
import CategoryTable from '../components/CategoryTable.vue'
import { useCategoryStore } from '../stores/category'
import type { Category, CategoryForm } from '../types/category'

const categoryStore = useCategoryStore()
const { categories, currentPage, lastPage, perPage, total, loading, saving, error } =
  storeToRefs(categoryStore)

const isModalOpen = ref(false)
const selectedCategory = ref<Category | null>(null)

onMounted(() => {
  categoryStore.fetchCategories()
})

function openAddModal() {
  categoryStore.error = null
  selectedCategory.value = null
  isModalOpen.value = true
}

function openEditModal(category: Category) {
  categoryStore.error = null
  selectedCategory.value = category
  isModalOpen.value = true
}

async function handleSave(form: CategoryForm) {
  try {
    if (selectedCategory.value) {
      await categoryStore.updateCategory(selectedCategory.value.id, form)
    } else {
      await categoryStore.createCategory(form)
    }
    isModalOpen.value = false
  } catch {
    // Pesan error ditampilkan di modal lewat store.error
  }
}

async function handleDelete(category: Category) {
  if (!window.confirm(`Hapus kategori "${category.name}"?`)) return
  await categoryStore.deleteCategory(category.id)
}
</script>

<template>
  <main class="min-w-0 flex-1 p-5 text-slate-900 sm:p-8 lg:p-10">
    <div class="mx-auto max-w-6xl">
      <header class="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 class="text-2xl font-bold sm:text-3xl">Kategori</h1>
        <button
          type="button"
          class="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          @click="openAddModal"
        >
          Tambah kategori
        </button>
      </header>

      <p v-if="error && !isModalOpen" class="mb-4 rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700">
        {{ error }}
      </p>

      <CategoryTable
        :categories="categories"
        :loading="loading"
        :current-page="currentPage"
        :last-page="lastPage"
        :per-page="perPage"
        :total="total"
        @edit="openEditModal"
        @delete="handleDelete"
        @change-page="categoryStore.fetchCategories"
        @change-per-page="categoryStore.setPerPage"
      />

      <CategoryFormModal
        :open="isModalOpen"
        :category="selectedCategory"
        :saving="saving"
        :error="error"
        @close="isModalOpen = false"
        @submit="handleSave"
      />
    </div>
  </main>
</template>
