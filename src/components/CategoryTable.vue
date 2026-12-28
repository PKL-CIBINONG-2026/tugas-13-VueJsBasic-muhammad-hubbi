<script setup lang="ts">
import { onMounted } from 'vue';
import { useCategoryStore } from '../stores/category';
import { storeToRefs } from 'pinia';

const categoryStore = useCategoryStore();

const {
  categories,
  loading,
  error
} = storeToRefs(categoryStore);

const { fetchCategories } = categoryStore;

onMounted(async () => {
  await fetchCategories();

  console.log(categories.value?.data.data);
});
</script>

<template>
  <section class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm" aria-label="Daftar kategori">
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-4">
      <h2 class="font-semibold">Daftar kategori <span class="ml-1 text-sm font-normal text-slate-400">3 kategori</span>
      </h2><input type="search" aria-label="Cari kategori" placeholder="Cari kategori..."
        class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm sm:w-60" />
    </div>
    <div class="overflow-x-auto">
      <table class="w-full text-left text-sm">
        <thead class="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th class="px-5 py-3 font-semibold">Nama kategori</th>
            <th class="px-5 py-3 font-semibold">Deskripsi</th>
            <th class="px-5 py-3 font-semibold">Jumlah buku</th>
            <th class="px-5 py-3 text-right font-semibold">Aksi</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr>
            <td class="px-5 py-4 font-medium">Fiksi</td>
            <td class="px-5 py-4 text-slate-500">Novel dan cerita rekaan</td>
            <td class="px-5 py-4 text-slate-600">12 buku</td>
            <td class="px-5 py-4 text-right"><button type="button" popovertarget="edit-category-modal"
                class="mr-3 font-medium text-indigo-600 hover:underline">Edit</button><button type="button"
                class="font-medium text-rose-600 hover:underline">Hapus</button></td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="border-t border-slate-100 px-5 py-3 text-xs text-slate-400">Menampilkan 3 dari 3 kategori</p>
  </section>
</template>
