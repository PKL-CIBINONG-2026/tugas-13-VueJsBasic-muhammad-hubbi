<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Category, CategoryForm } from '../types/category'

const props = defineProps<{
  open: boolean
  category: Category | null
  saving: boolean
  error: string | null
}>()

const emit = defineEmits<{
  close: []
  submit: [form: CategoryForm]
}>()

const name = ref('')
const description = ref('')

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      name.value = props.category?.name ?? ''
      description.value = props.category?.description ?? ''
    }
  },
)

function submitForm() {
  emit('submit', {
    name: name.value,
    description: description.value,
  })
}
</script>

<template>
  <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
    <section class="w-full max-w-lg rounded-xl border border-slate-200 bg-white shadow-xl">
      <div class="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <h2 class="text-lg font-semibold">
          {{ category ? 'Edit kategori' : 'Tambah kategori' }}
        </h2>
        <button type="button" class="rounded px-2 py-1 text-slate-400 hover:bg-slate-100" @click="emit('close')">
          ×
        </button>
      </div>

      <form class="grid gap-4 p-5" @submit.prevent="submitForm">
        <p v-if="error" class="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {{ error }}
        </p>

        <label class="grid gap-1.5 text-sm font-medium">
          Nama kategori
          <input
            v-model="name"
            type="text"
            required
            maxlength="60"
            placeholder="Contoh: Fiksi"
            class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500"
          />
        </label>

        <label class="grid gap-1.5 text-sm font-medium">
          Deskripsi
          <textarea
            v-model="description"
            rows="3"
            required
            placeholder="Deskripsi singkat kategori"
            class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500"
          />
        </label>

        <div class="flex justify-end gap-2 pt-2">
          <button
            type="button"
            class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50"
            @click="emit('close')"
          >
            Batal
          </button>
          <button
            type="submit"
            :disabled="saving"
            class="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {{ saving ? 'Menyimpan...' : 'Simpan' }}
          </button>
        </div>
      </form>
    </section>
  </div>
</template>
