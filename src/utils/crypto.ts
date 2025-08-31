
import CryptoJS from 'crypto-js';
const SECRET = import.meta.env.VITE_CRYPTO_SECRET || 'fallback_key';

export const encrypt = (plain: string): string => CryptoJS.AES.encrypt(plain, SECRET).toString();

export const decrypt = (cipher: string): string => {
  try {
    const bytes = CryptoJS.AES.decrypt(cipher, SECRET);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch {
    return '';
  }
};
