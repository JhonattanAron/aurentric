import { describe, expect, it } from 'vitest'
import { isAllowedRedirectUri } from './redirect-uri'

describe('isAllowedRedirectUri', () => {
  it('accepts exact HTTPS callback URLs for web and confidential clients', () => {
    expect(isAllowedRedirectUri('https://mino.aurentric.com/auth/callback', 'public')).toBe(true)
    expect(isAllowedRedirectUri('https://api.aurentric.com/oauth/callback', 'confidential')).toBe(true)
  })

  it('accepts loopback callbacks only for public clients', () => {
    expect(isAllowedRedirectUri('http://127.0.0.1:43129/auth/callback', 'public')).toBe(true)
    expect(isAllowedRedirectUri('http://localhost:4300/callback', 'public')).toBe(true)
    expect(isAllowedRedirectUri('http://localhost:4300/callback', 'confidential')).toBe(false)
    expect(isAllowedRedirectUri('http://192.168.1.5/callback', 'public')).toBe(false)
  })

  it('accepts a custom scheme only for public native clients', () => {
    expect(isAllowedRedirectUri('mino://auth/callback', 'public')).toBe(true)
    expect(isAllowedRedirectUri('mino://auth/callback', 'confidential')).toBe(false)
  })

  it('rejects wildcard, fragment, credentials, and dangerous schemes', () => {
    expect(isAllowedRedirectUri('https://*.aurentric.com/callback', 'public')).toBe(false)
    expect(isAllowedRedirectUri('https://mino.aurentric.com/callback#token', 'public')).toBe(false)
    expect(isAllowedRedirectUri('https://user:pass@mino.aurentric.com/callback', 'public')).toBe(false)
    expect(isAllowedRedirectUri('javascript:alert(1)', 'public')).toBe(false)
    expect(isAllowedRedirectUri('not-a-url', 'public')).toBe(false)
  })
})
