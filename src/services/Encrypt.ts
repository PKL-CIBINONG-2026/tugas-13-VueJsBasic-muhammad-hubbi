import type { EncryptedPayload } from "../types/payload";

function bytesToBase64(bytes:Uint8Array) {
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToBytes(base64:string) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function isEncryptedPayload(value: unknown): value is EncryptedPayload {
  if (!value || typeof value !== 'object') return false
  const payload = value as Record<string, unknown>
  return typeof payload.nonce === 'string'
    && typeof payload.tag === 'string'
    && typeof payload.ciphertext === 'string'
}

export async function encrypt(plaintext:string, cryptoKey:CryptoKey) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encodedText = new TextEncoder().encode(plaintext);

  const encryptedBuffer = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv, tagLength: 128 },
    cryptoKey,
    encodedText
  );

  const fullBytes = new Uint8Array(encryptedBuffer);

  const ciphertextBytes = fullBytes.slice(0, -16);
  const tagBytes = fullBytes.slice(-16);

  return {
    nonce: bytesToBase64(iv),
    ciphertext: bytesToBase64(ciphertextBytes),
    tag: bytesToBase64(tagBytes)
  };
}

export async function decrypt({ ciphertext, nonce, tag }:{ciphertext: string, nonce: string, tag:string}, cryptoKey:CryptoKey) {
  const nonceBytes = base64ToBytes(nonce);
  const ciphertextBytes = base64ToBytes(ciphertext);
  const tagBytes = base64ToBytes(tag);

  const combinedBytes = new Uint8Array(ciphertextBytes.length + tagBytes.length);
  combinedBytes.set(ciphertextBytes, 0);
  combinedBytes.set(tagBytes, ciphertextBytes.length);

  const decryptedBuffer = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: nonceBytes, tagLength: 128 },
    cryptoKey,
    combinedBytes
  );

  return new TextDecoder().decode(decryptedBuffer);
}

export async function getCryptoKey(): Promise<CryptoKey> {
  const encodedKey = import.meta.env.VITE_SECRET_KEY as string | undefined;

  if (!encodedKey) {
    throw new Error("VITE_SECRET_KEY tidak ditemukan di environment variables.");
  }

  const binaryString = atob(encodedKey.trim());
  const rawKey = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    rawKey[i] = binaryString.charCodeAt(i);
  }

  if (rawKey.byteLength !== 32) {
    throw new Error(`Panjang key tidak valid: ${rawKey.byteLength} bytes (wajib 32 bytes).`);
  }

  // 2. Import menjadi CryptoKey
  return await crypto.subtle.importKey(
    "raw",
    rawKey,
    { name: "AES-GCM" },
    false,
    ["encrypt", "decrypt"]
  );
}
