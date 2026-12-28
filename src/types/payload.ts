export interface EncryptedPayload {
  nonce: string
  tag: string
  ciphertext: string
}
