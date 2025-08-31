
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CRYPTO_SECRET: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
