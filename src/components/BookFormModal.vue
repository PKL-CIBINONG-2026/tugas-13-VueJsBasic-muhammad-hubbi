<template>
  <section :id="id" popover
    class="m-auto w-[min(100%-2rem,40rem)] rounded-xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/40">
    <div class="flex items-start justify-between border-b border-slate-100 px-5 py-4">
      <div>
        <h2 class="text-lg font-semibold">{{ editing ? 'Edit buku' : 'Tambah buku' }}</h2>
        <p class="mt-1 text-sm text-slate-500">
          {{ editing ? 'Perbarui informasi buku.' : 'Isi informasi buku yang ingin ditambahkan.' }}</p>
      </div><button type="button" :popovertarget="id" popovertargetaction="hide" aria-label="Tutup dialog"
        class="rounded-lg px-2 py-1 text-xl text-slate-400 hover:bg-slate-100">×</button>
    </div>
    <form class="grid gap-4 p-5 sm:grid-cols-2">
      <label class="grid gap-1.5 text-sm font-medium">Judul buku<input type="text"
          :value="editing ? 'Laut Bercerita' : undefined" placeholder="Masukkan judul buku"
          class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" /></label>
      <label class="grid gap-1.5 text-sm font-medium">Penulis<input type="text"
          :value="editing ? 'Leila S. Chudori' : undefined" placeholder="Nama penulis"
          class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" /></label>
      <label class="grid gap-1.5 text-sm font-medium">Kategori<select
          class="rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal text-slate-600 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100">
          <option value="">Pilih kategori</option>
          <option>Fiksi</option>
          <option>Pendidikan</option>
          <option>Sejarah</option>
        </select></label>
      <label class="grid gap-1.5 text-sm font-medium">ISBN<input type="text"
          :value="editing ? '978-602-424-694-5' : undefined" placeholder="Contoh: 978-602-..."
          class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" /></label>
      <label class="grid gap-1.5 text-sm font-medium">Stok<input type="number" min="0" :value="editing ? 7 : undefined"
          placeholder="0"
          class="rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" /></label>
      <div class="flex items-end justify-end gap-2"><button type="button" :popovertarget="id" popovertargetaction="hide"
          class="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium hover:bg-slate-50">Batal</button><button
          type="button"
          class="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700">{{ editing ? 'Simpan perubahan' : 'Simpan buku' }}</button>
      </div>
    </form>
  </section>
</template>

<script setup lang="ts">
defineProps<{ id: string; editing?: boolean }>()
</script>
