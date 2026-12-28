<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import CategoryFormModal from '../components/CategoryFormModal.vue'
import CategoryTable from '../components/CategoryTable.vue'
import ConfirmDeleteModal from '../components/ConfirmDeleteModal.vue'
import { useCategoryStore } from '../stores/category'
import type { Category, CategoryPayload } from '../types/category'

const categoryStore = useCategoryStore()
const { categories, pageData, loading, submitting, error, formError, fieldErrors } =
  storeToRefs(categoryStore)

const isFormOpen = ref(false)
const editingCategory = ref<Category | null>(null)
const deletingCategory = ref<Category | null>(null)

onMounted(() => {
  categoryStore.fetchCategories()
})

function openCreateModal() {
  categoryStore.clearFormErrors()
  editingCategory.value = null
  isFormOpen.value = true
}

function openEditModal(category: Category) {
  categoryStore.clearFormErrors()
  editingCategory.value = category
  isFormOpen.value = true
}

function closeFormModal() {
  isFormOpen.value = false
  editingCategory.value = null
}

async function handleSubmit(payload: CategoryPayload) {
  try {
    if (editingCategory.value) {
      await categoryStore.updateCategory(editingCategory.value.id, payload)
    } else {
      await categoryStore.createCategory(payload)
    }
    closeFormModal()
  } catch {
    // Error ditangani di store agar tetap tampil di modal.
  }
}

async function confirmDelete() {
  if (!deletingCategory.value) return
  try {
    await categoryStore.deleteCategory(deletingCategory.value)
    deletingCategory.value = null
  } catch {
    deletingCategory.value = null
  }
}
</script>

<template>
  <main class="min-w-0 flex-1 p-5 text-slate-900 sm:p-8 lg:p-10">
    <div class="mx-auto max-w-6xl">
      <header class="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p class="mb-1 text-sm text-slate-500">Koleksi / Kategori</p>
          <h1 class="text-2xl font-bold tracking-tight sm:text-3xl">Kategori</h1>
        </div>
        <button
          type="button"
          class="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
          @click="openCreateModal"
        >
          Tambah kategori
        </button>
      </header>

      <CategoryTable
        :categories="categories"
        :page-data="pageData"
        :loading="loading"
        :error="error"
        @edit="openEditModal"
        @delete="deletingCategory = $event"
        @change-page="categoryStore.fetchCategories($event)"
        @retry="categoryStore.fetchCategories(pageData?.current_page ?? 1)"
      />

      <CategoryFormModal
        :open="isFormOpen"
        :category="editingCategory"
        :submitting="submitting"
        :error="formError"
        :field-errors="fieldErrors"
        @close="closeFormModal"
        @submit="handleSubmit"
      />

      <ConfirmDeleteModal
        :open="Boolean(deletingCategory)"
        title="Hapus kategori"
        :message="`Apakah Anda yakin ingin menghapus kategori '${deletingCategory?.name ?? ''}'?`"
        :loading="submitting"
        @close="deletingCategory = null"
        @confirm="confirmDelete"
      />
    </div>
  </main>
</template>
