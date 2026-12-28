import { decrypt, getCryptoKey } from "./Encrypt";

interface CookieOptions {
  days?: number;
  path?: string;
  domain?: string;
  secure?: boolean;
  sameSite?: 'Strict' | 'Lax' | 'None';
}

export function setCookie(name: string, value: string, option: CookieOptions = {}) {
  const {
    days = 7,
    path = '/',
    domain,
    secure = window.location.protocol === 'https:',
    sameSite = 'Lax',
  } = option;

  let cookieString = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;

  if (days) {
     const date = new Date();
     date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
     cookieString += `; expires=${date.toUTCString()}`;
   }

   if (path) {
     cookieString += `; path=${path}`;
   }

   if (domain) {
     cookieString += `; domain=${domain}`;
   }

   if (secure) {
     cookieString += '; secure';
   }

   if (sameSite) {
     cookieString += `; SameSite=${sameSite}`;
   }

   document.cookie = cookieString;
}

export function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;

  const encodedName = encodeURIComponent(name);
  const cookies = document.cookie.split(';');

  for (const cookie of cookies) {
    const [cookieName, ...cookieValueParts] = cookie.trim().split('=');

    if (cookieName === encodedName) {
      return decodeURIComponent(cookieValueParts.join('='));
    }
  }

  return null;
}

export async function getCookieEncrypted(name: string): Promise<string> {
  const cookieValue = getCookie(name);

    if(!cookieValue){
      throw new Error("cookie tidak ada");
    }

    const {tag, ciphertext, nonce} = JSON.parse(atob(cookieValue));
    const cryptoKey = await getCryptoKey();
    return await decrypt({tag, ciphertext, nonce}, cryptoKey);
}