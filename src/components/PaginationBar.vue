<script setup lang="ts">
defineProps<{
  currentPage: number
  lastPage: number
  from: number | null
  to: number | null
  total: number
  label: string
}>()

const emit = defineEmits<{
  changePage: [page: number]
}>()
</script>

<template>
  <div class="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
    <p>
      Menampilkan {{ from ?? 0 }}–{{ to ?? 0 }} dari {{ total }} {{ label }}
    </p>
    <div v-if="lastPage > 1" class="flex items-center gap-2">
      <button
        type="button"
        :disabled="currentPage <= 1"
        class="rounded-lg border border-slate-300 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        @click="emit('changePage', currentPage - 1)"
      >
        Sebelumnya
      </button>
      <span class="px-1 font-medium text-slate-700">
        Halaman {{ currentPage }} / {{ lastPage }}
      </span>
      <button
        type="button"
        :disabled="currentPage >= lastPage"
        class="rounded-lg border border-slate-300 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        @click="emit('changePage', currentPage + 1)"
      >
        Berikutnya
      </button>
    </div>
  </div>
</template>
