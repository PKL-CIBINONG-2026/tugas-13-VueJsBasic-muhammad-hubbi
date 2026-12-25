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
// 1. Enkripsi: Memisahkan ciphertext dan tag (16 byte terakhir)
export async function encrypt(plaintext:string, cryptoKey:CryptoKey) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encodedText = new TextEncoder().encode(plaintext);

  const encryptedBuffer = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv, tagLength: 128 }, // tagLength default = 128 bit (16 byte)
    cryptoKey,
    encodedText
  );

  const fullBytes = new Uint8Array(encryptedBuffer);
  
  // Pisahkan ciphertext dan 16 byte terakhir sebagai tag
  const ciphertextBytes = fullBytes.slice(0, -16);
  const tagBytes = fullBytes.slice(-16);

  return {
    nonce: bytesToBase64(iv),
    ciphertext: bytesToBase64(ciphertextBytes),
    tag: bytesToBase64(tagBytes)
  };
}

// 2. Dekripsi: Menggabungkan kembali ciphertext + tag sebelum masuk ke subtle.decrypt
export async function decrypt({ ciphertext, nonce, tag }:{ciphertext: string, nonce: string, tag:string}, cryptoKey:CryptoKey) {
  const nonceBytes = base64ToBytes(nonce);
  const ciphertextBytes = base64ToBytes(ciphertext);
  const tagBytes = base64ToBytes(tag);

  // Gabungkan ciphertext dan tag menjadi satu Uint8Array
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

  // Validasi panjang key (wajib 32 byte untuk AES-256)
  if (rawKey.byteLength !== 32) {
    throw new Error(`Panjang key tidak valid: ${rawKey.byteLength} bytes (wajib 32 bytes).`);
  }

  // 2. Import menjadi CryptoKey
  return await crypto.subtle.importKey(
    "raw",
    rawKey,
    { name: "AES-GCM" },
    false, // false = key tidak bisa di-export ulang dari memory browser
    ["encrypt", "decrypt"]
  );
}

