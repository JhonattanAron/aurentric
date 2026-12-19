/// <reference types="@cloudflare/workers-types" />

declare global {
  interface CloudflareEnv {
    DB: D1Database
    AUTH_SECRET: string
    AUTH_GOOGLE_ID: string
    AUTH_GOOGLE_SECRET: string
    AURENTRIC_ADMIN_IDS: string
    RESEND_API_KEY: string
    RESEND_FROM_EMAIL: string
    SSO_ISSUER: string
    SSO_PRIVATE_KEY: string
    SSO_KEY_ID: string
  }
}

export {}
