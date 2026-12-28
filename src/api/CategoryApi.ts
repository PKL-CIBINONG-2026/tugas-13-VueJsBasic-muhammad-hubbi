import { baseUrl } from "../config/api";
import { decrypt, getCryptoKey, isEncryptedPayload } from "../services/Encrypt";
import type { Category, CategoryListResponse, PaginatedData } from "../types/category";

export async function getCategories(
  token: string,
): Promise<CategoryListResponse> {
  const cryptoKey = await getCryptoKey();
  const response = await fetch(`${baseUrl}/category`, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  const body: unknown = await response.json().catch(() => null);
  let result: unknown;
  if(isEncryptedPayload(body)){
    result= JSON.parse(await decrypt(body, cryptoKey)) as unknown;
  }

  if (!response.ok) {
    const message =
      result && typeof result === "object" && "message" in result
        ? String(result.message)
        : `Request gagal (${response.status}).`;
    throw new Error(message);
  }

  return result as CategoryListResponse;
}
