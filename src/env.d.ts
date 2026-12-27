/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly SITE_ENV: 'production' | 'preview' | 'development'
  readonly PUBLIC_UMAMI_WEBSITE_ID?: string
  readonly PUBLIC_UMAMI_SCRIPT_URL?: string
  readonly PUBLIC_LOOPS_FORM_ID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
