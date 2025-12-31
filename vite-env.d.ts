/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

// 使用命名空間擴展，為全域的 process.env 提供 API_KEY 類型定義
// 這樣做可以避免直接使用 declare var process 導致的命名衝突
declare namespace NodeJS {
  interface ProcessEnv {
    readonly API_KEY: string;
  }
}
