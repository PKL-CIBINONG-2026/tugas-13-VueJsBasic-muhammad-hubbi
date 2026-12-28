<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Category, PaginatedData } from '../types/category'
import PaginationBar from './PaginationBar.vue'

const props = defineProps<{
  categories: Category[]
  pageData: PaginatedData<Category> | null
  loading: boolean
  error: string | null
}>()

const emit = defineEmits<{
  edit: [category: Category]
  delete: [category: Category]
  changePage: [page: number]
  retry: []
}>()

const search = ref('')

const filteredCategories = computed(() => {
  const query = search.value.trim().toLowerCase()
  if (!query) return props.categories
  return props.categories.filter((category) => {
    const name = category.name.toLowerCase()
    const slug = category.slug.toLowerCase()
    const description = (category.description ?? '').toLowerCase()
    return name.includes(query) || slug.includes(query) || description.includes(query)
  })
})
</script>

<template>
  <section class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm" aria-label="Daftar kategori">
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-4">
      <h2 class="font-semibold">
        Daftar kategori
        <span class="ml-1 text-sm font-normal text-slate-400">
          {{ pageData?.total ?? filteredCategories.length }} kategori
        </span>
      </h2>
      <input
        v-model="search"
        type="search"
        aria-label="Cari kategori"
        placeholder="Cari kategori..."
        class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:w-60"
      />
    </div>

    <div v-if="error" class="flex items-center justify-between gap-4 border-b border-rose-100 bg-rose-50 px-5 py-3 text-sm text-rose-700">
      <span>{{ error }}</span>
      <button type="button" class="font-semibold underline" @click="emit('retry')">Coba lagi</button>
    </div>

    <div v-if="loading" class="px-5 py-10 text-center text-sm text-slate-500">
      Memuat data kategori...
    </div>

    <div v-else-if="filteredCategories.length === 0" class="px-5 py-10 text-center text-sm text-slate-500">
      {{ search ? 'Kategori yang cocok tidak ditemukan.' : 'Belum ada data kategori.' }}
    </div>

    <div v-else class="overflow-x-auto">
      <table class="w-full text-left text-sm">
        <thead class="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th class="px-5 py-3 font-semibold">Nama kategori</th>
            <th class="px-5 py-3 font-semibold">Slug</th>
            <th class="px-5 py-3 font-semibold">Deskripsi</th>
            <th class="px-5 py-3 text-right font-semibold">Aksi</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr v-for="category in filteredCategories" :key="category.id ?? category.slug">
            <td class="px-5 py-4 font-medium text-slate-900">{{ category.name }}</td>
            <td class="px-5 py-4 font-mono text-xs text-slate-500">{{ category.slug }}</td>
            <td class="px-5 py-4 text-slate-600">{{ category.description || '-' }}</td>
            <td class="px-5 py-4 text-right whitespace-nowrap">
              <button
                type="button"
                class="mr-3 font-medium text-indigo-600 hover:underline"
                @click="emit('edit', category)"
              >
                Edit
              </button>
              <button
                type="button"
                class="font-medium text-rose-600 hover:underline"
                @click="emit('delete', category)"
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
      label="kategori"
      @change-page="emit('changePage', $event)"
    />
  </section>
</template>
