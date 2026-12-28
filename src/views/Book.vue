<script setup lang="ts">
import BookFormModal from '../components/BookFormModal.vue'
import BookTable from '../components/BookTable.vue'
</script>

<template>
  <main class="min-w-0 flex-1 p-5 text-slate-900 sm:p-8 lg:p-10">
    <div class="mx-auto max-w-6xl">
      <header class="mb-8 flex flex-wrap items-start justify-between gap-4"><div><p class="mb-1 text-sm text-slate-500">Koleksi / Buku</p><h1 class="text-2xl font-bold tracking-tight sm:text-3xl">Buku</h1><p class="mt-2 text-sm text-slate-500">Kelola informasi buku dalam perpustakaan Anda.</p></div><button type="button" popovertarget="add-book-modal" class="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700">Tambah buku</button></header>
      <BookFormModal id="add-book-modal" />
      <BookFormModal id="edit-book-modal" editing />
      <BookTable />
    </div>
  </main>
</template>
