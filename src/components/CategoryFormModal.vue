<script setup lang="ts">
import { reactive, watch } from 'vue'
import type { ValidationErrors } from '../services/Fetch'
import type { Category, CategoryPayload } from '../types/category'

const props = defineProps<{
  open: boolean
  category: Category | null
  submitting?: boolean
  error?: string | null
  fieldErrors?: ValidationErrors
}>()

const emit = defineEmits<{
  close: []
  submit: [payload: CategoryPayload]
}>()

const form = reactive<CategoryPayload>({
  name: '',
  description: '',
})

watch(
  () => [props.open, props.category] as const,
  ([isOpen, category]) => {
    if (!isOpen) return
    form.name = category?.name ?? ''
    form.description = category?.description ?? ''
  },
  { immediate: true },
)

function handleSubmit() {
  emit('submit', {
    name: form.name.trim(),
    description: form.description.trim(),
  })
}
</script>

<template>
  <div
    v-if="open"
    class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"
    role="dialog"
    aria-modal="true"
    :aria-label="category ? 'Edit kategori' : 'Tambah kategori'"
    @keydown.esc="emit('close')"
  >
    <section class="w-full max-w-lg rounded-xl border border-slate-200 bg-white text-slate-900 shadow-2xl">
      <div class="flex items-start justify-between border-b border-slate-100 px-5 py-4">
        <div>
          <h2 class="text-lg font-semibold">{{ category ? 'Edit kategori' : 'Tambah kategori' }}</h2>
          <p class="mt-1 text-sm text-slate-500">
            {{ category ? 'Perbarui informasi kategori.' : 'Isi informasi kategori baru.' }}
          </p>
        </div>
        <button
          type="button"
          aria-label="Tutup dialog"
          class="rounded-lg px-2 py-1 text-xl text-slate-400 hover:bg-slate-100"
          @click="emit('close')"
        >
          ×
        </button>
      </div>

      <form class="grid gap-4 p-5" @submit.prevent="handleSubmit">
        <p v-if="error" role="alert" class="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {{ error }}
        </p>

        <label class="grid gap-1.5 text-sm font-medium">
          Nama kategori
          <input
            v-model="form.name"
            type="text"
            required
            maxlength="60"
            placeholder="Contoh: Fiksi"
            class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
          <span v-if="fieldErrors?.name?.[0]" class="text-xs font-normal text-rose-600">
            {{ fieldErrors.name[0] }}
          </span>
        </label>

        <label class="grid gap-1.5 text-sm font-medium">
          Deskripsi
          <textarea
            v-model="form.description"
            rows="3"
            required
            placeholder="Deskripsi singkat kategori"
            class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
          <span v-if="fieldErrors?.description?.[0]" class="text-xs font-normal text-rose-600">
            {{ fieldErrors.description[0] }}
          </span>
        </label>

        <div class="mt-2 flex justify-end gap-2">
          <button
            type="button"
            :disabled="submitting"
            class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50 disabled:opacity-50"
            @click="emit('close')"
          >
            Batal
          </button>
          <button
            type="submit"
            :disabled="submitting"
            class="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {{ submitting ? 'Menyimpan...' : category ? 'Simpan perubahan' : 'Simpan kategori' }}
          </button>
        </div>
      </form>
    </section>
  </div>
</template>
