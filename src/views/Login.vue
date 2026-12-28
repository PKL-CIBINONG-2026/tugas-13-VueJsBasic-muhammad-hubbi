<script lang="ts" setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import type { LoginCredentials } from '../types/auth';
import { useAuthStore } from '../stores/auth';

const auth = useAuthStore();
const router = useRouter();

const credential = ref<LoginCredentials>({
  email: "",
  password: ""
});

const login = async () => {
  try {
    await auth.login(credential.value);
    credential.value.password = '';
    await router.push('/category');
  } catch {
  }
}

</script>

<template>
  <main class="min-h-screen bg-white px-6 py-12 text-zinc-900 sm:flex sm:items-center sm:justify-center">
    <section class="mx-auto w-full max-w-sm">

      <h1 class="text-3xl font-semibold tracking-tight">Sign in</h1>

      <form class="mt-8 space-y-5" @submit.prevent="login">
        <div>
          <label for="email" class="mb-2 block text-sm font-medium">Email</label>
          <input id="email" type="email" autocomplete="email" placeholder="you@example.com" v-model="credential.email"
            class="w-full rounded-lg border border-zinc-200 px-3.5 py-3 text-sm outline-none transition placeholder:text-zinc-400 focus:border-zinc-500" />
        </div>

        <div>
          <div class="mb-2 flex items-center justify-between">
            <label for="password" class="text-sm font-medium">Password</label>
          </div>
          <input id="password" type="password" autocomplete="current-password" placeholder="Enter your password"
            v-model="credential.password"
            class="w-full rounded-lg border border-zinc-200 px-3.5 py-3 text-sm outline-none transition placeholder:text-zinc-400 focus:border-zinc-500" />
        </div>

        <p v-if="auth.error" role="alert" class="text-sm text-red-600">{{ auth.error }}</p>
        <p v-if="auth.user" role="status" class="text-sm text-green-700">Signed in as {{ auth.user.email }}</p>

        <button type="submit" :disabled="auth.loading"
          class="w-full rounded-lg bg-zinc-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-zinc-700">
          {{ auth.loading ? 'Signing in…' : 'Sign in' }}
        </button>
      </form>

    </section>
  </main>
</template>
