<script lang="ts" setup>
import { ref } from 'vue';
import type { loginRequest } from './types/loginRequest';
import { decrypt, encrypt, getCryptoKey } from './service/Encrypt';
import { baseUrl } from './config/api';


const credential = ref<loginRequest>({
  email: "",
  password: ""
});

const login = async (data: loginRequest) => {
  const cryptoKey = await getCryptoKey();
  const encryptedData = await encrypt(JSON.stringify(data), cryptoKey);
  const response = await fetch(`${baseUrl}/login`, {
    method: 'POST',
    body: JSON.stringify(encryptedData),
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    }
  });

  const responseBody = await response.json();
  let result = responseBody;
  if (
    responseBody &&
    typeof responseBody.nonce === 'string' &&
    typeof responseBody.tag === 'string' &&
    typeof responseBody.ciphertext === 'string'
  ) {
    result = JSON.parse(await decrypt(responseBody, cryptoKey));
  }

  if (!response.ok) {
    throw new Error(result.message ?? `HTTP error! Status: ${response.status}`);
  }

  console.log(result.data.token);
}

</script>

<template>
  <main class="min-h-screen bg-white px-6 py-12 text-zinc-900 sm:flex sm:items-center sm:justify-center">
    <section class="mx-auto w-full max-w-sm">

      <h1 class="text-3xl font-semibold tracking-tight">Sign in</h1>

      <form class="mt-8 space-y-5" @submit.prevent="login(credential)">
        <div>
          <label for="email" class="mb-2 block text-sm font-medium">Email</label>
          <input id="email" type="email" autocomplete="email" placeholder="you@example.com" v-model="credential.email"
            class="w-full rounded-lg border border-zinc-200 px-3.5 py-3 text-sm outline-none transition placeholder:text-zinc-400 focus:border-zinc-500" />
        </div>

        <div>
          <div class="mb-2 flex items-center justify-between">
            <label for="password" class="text-sm font-medium">Password</label>
            <a href="#" class="text-xs text-zinc-500 hover:text-zinc-900">Forgot password?</a>
          </div>
          <input id="password" type="password" autocomplete="current-password" placeholder="Enter your password"
            v-model="credential.password"
            class="w-full rounded-lg border border-zinc-200 px-3.5 py-3 text-sm outline-none transition placeholder:text-zinc-400 focus:border-zinc-500" />
        </div>

        <button type="submit"
          class="w-full rounded-lg bg-zinc-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-zinc-700">
          Sign in
        </button>
      </form>


    </section>
  </main>
</template>
