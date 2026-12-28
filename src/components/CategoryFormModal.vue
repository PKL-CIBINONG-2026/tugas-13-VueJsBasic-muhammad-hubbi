<template>
  <section :id="id" popover
    class="m-auto w-[min(100%-2rem,32rem)] rounded-xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/40">
    <div class="flex items-start justify-between border-b border-slate-100 px-5 py-4">
      <div>
        <h2 class="text-lg font-semibold">{{ editing ? 'Edit kategori' : 'Tambah kategori' }}</h2>
        <p class="mt-1 text-sm text-slate-500">
          {{ editing ? 'Perbarui informasi kategori.' : 'Isi informasi kategori baru.' }}</p>
      </div>
      <button type="button" :popovertarget="id" popovertargetaction="hide" aria-label="Tutup dialog"
        class="rounded-lg px-2 py-1 text-xl text-slate-400 hover:bg-slate-100">×</button>
    </div>
    <form class="grid gap-4 p-5">
      <label class="grid gap-1.5 text-sm font-medium">Nama kategori<input type="text"
          :value="editing ? 'Fiksi' : undefined" :placeholder="editing ? undefined : 'Contoh: Fiksi'"
          class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" /></label>
      <label class="grid gap-1.5 text-sm font-medium">Deskripsi<input type="text"
          :value="editing ? 'Novel dan cerita rekaan' : undefined"
          :placeholder="editing ? undefined : 'Deskripsi singkat kategori'"
          class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" /></label>
      <div class="mt-2 flex justify-end gap-2"><button type="button" :popovertarget="id" popovertargetaction="hide"
          class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50">Batal</button><button
          type="button"
          class="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">{{ editing ? 'Simpan perubahan' : 'Simpan kategori' }}</button>
      </div>
    </form>
  </section>
</template>

<script setup lang="ts">
defineProps<{ id: string; editing?: boolean }>()
</script>
