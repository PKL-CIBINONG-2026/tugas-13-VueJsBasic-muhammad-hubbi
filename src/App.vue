<script setup lang="ts">
import { RouterView, useRoute } from 'vue-router'
import LibrarySidebar from './components/LibrarySidebar.vue'

const route = useRoute()
</script>
<template>
  <div v-if="route.meta.requiresAuth" class="min-h-screen bg-slate-50 md:flex">
    <LibrarySidebar />
    <RouterView />
  </div>
  <RouterView v-else />
</template>
