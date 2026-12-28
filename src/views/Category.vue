<script setup lang="ts">
import CategoryFormModal from '../components/CategoryFormModal.vue'
import CategoryTable from '../components/CategoryTable.vue'
</script>

<template>
  <main class="min-w-0 flex-1 p-5 text-slate-900 sm:p-8 lg:p-10">
    <div class="mx-auto max-w-6xl">
      <header class="mb-8 flex flex-wrap items-start justify-between gap-4"><h1 class="text-2xl font-bold tracking-tight sm:text-3xl">Kategori</h1><button type="button" popovertarget="add-category-modal" class="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700">Tambah kategori</button></header>
      <CategoryFormModal id="add-category-modal" />
      <CategoryTable />
      <CategoryFormModal id="edit-category-modal" editing />
    </div>
  </main>
</template>
