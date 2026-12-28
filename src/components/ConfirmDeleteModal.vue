<script setup lang="ts">
defineProps<{
  open: boolean
  title: string
  message: string
  loading?: boolean
}>()

const emit = defineEmits<{
  close: []
  confirm: []
}>()
</script>

<template>
  <div
    v-if="open"
    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"
    role="dialog"
    aria-modal="true"
    :aria-label="title"
    @keydown.esc="emit('close')"
  >
    <div class="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-2xl">
      <h2 class="text-lg font-semibold text-slate-900">{{ title }}</h2>
      <p class="mt-2 text-sm text-slate-600">{{ message }}</p>
      <div class="mt-6 flex justify-end gap-2">
        <button
          type="button"
          :disabled="loading"
          class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          @click="emit('close')"
        >
          Batal
        </button>
        <button
          type="button"
          :disabled="loading"
          class="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700 disabled:opacity-50"
          @click="emit('confirm')"
        >
          {{ loading ? 'Menghapus...' : 'Hapus' }}
        </button>
      </div>
    </div>
  </div>
</template>
