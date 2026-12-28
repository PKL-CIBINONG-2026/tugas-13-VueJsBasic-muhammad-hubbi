<template>
  <aside class="flex w-full shrink-0 flex-col border-b border-slate-700 bg-slate-900 p-5 text-slate-100 md:min-h-screen md:w-64 md:border-b-0 md:border-r md:border-r-slate-800">
    <RouterLink to="/category" class="mb-8 flex items-center gap-3 text-lg font-bold text-white">
      <span class="grid size-10 place-items-center rounded-xl bg-indigo-500 text-white" aria-hidden="true"><svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/><path d="M8 7h8M8 11h8"/></svg></span>
      Perpustakaan
    </RouterLink>
    <p class="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-300">Menu utama</p>
    <nav aria-label="Navigasi utama" class="flex gap-2 md:flex-col">
      <RouterLink to="/category" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800 hover:text-white [&.router-link-active]:bg-indigo-500/20 [&.router-link-active]:text-indigo-200">
        <svg aria-hidden="true" viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></svg> Kategori
      </RouterLink>
      <RouterLink to="/book" class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800 hover:text-white [&.router-link-active]:bg-indigo-500/20 [&.router-link-active]:text-indigo-200">
        <svg aria-hidden="true" viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/><path d="M8 7h8M8 11h8"/></svg> Buku
      </RouterLink>
    </nav>
    <p class="mt-auto hidden pt-8 text-xs text-slate-300 md:block">Kelola koleksi dengan mudah.</p>
  </aside>
</template>
