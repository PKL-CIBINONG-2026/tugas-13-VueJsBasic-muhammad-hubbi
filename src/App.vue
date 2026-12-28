<script setup lang="ts">
import { RouterView } from 'vue-router';
import LibrarySidebar from './components/LibrarySidebar.vue';
</script>
<template>
   <div class="min-h-screen bg-slate-50 md:flex">
      <LibrarySidebar />
      <RouterView />
   </div>
</template>
