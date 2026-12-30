<script setup lang="ts" generic="T extends Book[] | Category[]">
import { computed, ref } from 'vue';
import type { Book } from '../types/book';
import type { Category } from '../types/category';

const props = defineProps<{
	data: T,
	loading: boolean
	currentPage: number
	lastPage: number
	perPage: number
	total: number
}>();

const emit = defineEmits<{
	edit: [data: T],
	delete: [data: T],
	changePage: [page: number],
	changePerPage: [perPage: number]
}>();

const search = ref('');

function isBook(data: Book[] | Category[]): data is Book[] {
	return data.length > 0 && "title" in data[0];
}

const filteredData = computed(() => {
	const keyword = search.value.trim().toLowerCase()
	if (!keyword) return props.data
	if (isBook(props.data)) {
		return props.data.filter((item: Book) =>
			item.title.toLowerCase().includes(keyword) ||
			item.isbn.toLowerCase().includes(keyword) ||
			(item.category?.name ?? '').toLowerCase().includes(keyword))
	} else {
		return props.data.filter(
			(item) =>
				item.name.toLowerCase().includes(keyword) ||
				(item.description ?? '').toLowerCase().includes(keyword),
		)
	}
});

</script>

<template>
  <section class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-4">
      <h2 class="font-semibold">
        Daftar kategori
        <span class="ml-1 text-sm font-normal text-slate-400">{{ total }} kategori</span>
      </h2>
      <input v-model="search" type="search" placeholder="Cari kategori..."
        class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm sm:w-60" />
    </div>

    <p v-if="loading" class="p-8 text-center text-sm text-slate-500">Memuat data...</p>
    <p v-else-if="filteredData.length === 0" class="p-8 text-center text-sm text-slate-500">
      Belum ada data kategori.
    </p>

    <div v-else class="overflow-x-auto">
      <table class="w-full text-left text-sm">
        <thead class="bg-slate-50 text-xs uppercase text-slate-500">
          <tr>
            <th class="px-5 py-3 font-semibold">Nama kategori</th>
            <th class="px-5 py-3 font-semibold">Slug</th>
            <th class="px-5 py-3 font-semibold">Deskripsi</th>
            <th class="px-5 py-3 text-right font-semibold">Aksi</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr v-for="category in filteredData" :key="category.id">
            <td class="px-5 py-4 font-medium">{{ category.name }}</td>
            <td class="px-5 py-4 text-slate-500">{{ category.slug }}</td>
            <td class="px-5 py-4 text-slate-600">{{ category.description || '-' }}</td>
            <td class="px-5 py-4 text-right whitespace-nowrap">
              <button type="button" class="mr-3 font-medium text-indigo-600 hover:underline text-2xl"
                @click="emit('edit', category)">
                <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                  <path d="M0 0h24v24H0z" fill="none" />
                  <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
                    <path
                      d="m16.475 5.408l2.117 2.117m-.756-3.982L12.109 9.27a2.1 2.1 0 0 0-.58 1.082L11 13l2.648-.53c.41-.082.786-.283 1.082-.579l5.727-5.727a1.853 1.853 0 1 0-2.621-2.621" />
                    <path d="M19 15v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3" />
                  </g>
                </svg>
              </button>
              <button type="button" class="font-medium text-rose-600 hover:underline text-2xl" @click="emit('delete', category)">
                <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                  <path d="M0 0h24v24H0z" fill="none" />
                  <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                    stroke-width="2"
                    d="M4 6h16l-1.58 14.22A2 2 0 0 1 16.432 22H7.568a2 2 0 0 1-1.988-1.78zm3.345-2.853A2 2 0 0 1 9.154 2h5.692a2 2 0 0 1 1.81 1.147L18 6H6zM2 6h20m-12 5v5m4-5v5" />
                </svg>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div
      class="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
      <div class="flex items-center gap-3">
        <span>Halaman {{ currentPage }} dari {{ lastPage }} (Total {{ total }})</span>
        <label class="flex items-center gap-1.5">
          <span>Tampilkan</span>
          <select :value="perPage" class="rounded border border-slate-300 bg-white px-2 py-1 text-slate-700"
            @change="emit('changePerPage', Number(($event.target as HTMLSelectElement).value))">
            <option :value="5">5</option>
            <option :value="10">10</option>
            <option :value="25">25</option>
            <option :value="50">50</option>
          </select>
        </label>
      </div>
      <div v-if="lastPage > 1" class="flex gap-2">
        <button type="button" :disabled="currentPage <= 1"
          class="rounded border border-slate-300 px-3 py-1 disabled:opacity-40"
          @click="emit('changePage', currentPage - 1)">
          Sebelumnya
        </button>
        <button type="button" :disabled="currentPage >= lastPage"
          class="rounded border border-slate-300 px-3 py-1 disabled:opacity-40"
          @click="emit('changePage', currentPage + 1)">
          Berikutnya
        </button>
      </div>
    </div>
  </section>
</template>