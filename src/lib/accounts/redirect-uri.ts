export function isAllowedRedirectUri(value: string, clientType: 'public' | 'confidential') {
  if (value.includes('*') || value.length > 2048) return false

  let uri: URL
  try {
    uri = new URL(value)
  } catch {
    return false
  }

  if (uri.username || uri.password || uri.hash) return false
  if (uri.protocol === 'https:') return true

  if (uri.protocol === 'http:') {
    const loopbackHosts = new Set(['localhost', '127.0.0.1', '[::1]'])
    return clientType === 'public' && loopbackHosts.has(uri.hostname)
  }

  // Native app schemes are public clients. Do not accept browser or OS schemes.
  return clientType === 'public' && /^[a-z][a-z0-9+.-]*:$/i.test(uri.protocol) &&
    !['javascript:', 'data:', 'file:', 'http:', 'https:'].includes(uri.protocol.toLowerCase())
}
