const API_BASE = '/api'

async function request(path, options = {}) {
  const token = typeof window !== 'undefined' && localStorage.getItem('auth')
    ? JSON.parse(localStorage.getItem('auth'))?.token
    : null
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  }
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const msg = data.error || (data.details && typeof data.details === 'object'
      ? Object.values(data.details).join('. ')
      : 'Request failed')
    throw new Error(msg)
  }
  return data
}

export async function register(email, password, displayName) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email, password, displayName }),
  })
}

export async function login(email, password) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}
