const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }))
    throw new Error(err.error || 'Request failed')
  }
  return res.json()
}

export async function createProfile(profile) {
  return request('/profile', {
    method: 'POST',
    body: JSON.stringify(profile),
  })
}

export async function evaluatePassword(password, userId, feedbackType = 'personalized') {
  // Note: In production, ensure HTTPS is enforced
  return request('/evaluate', {
    method: 'POST',
    body: JSON.stringify({ password, userId, feedbackType }),
  })
}

export async function evaluateBoth(password, userId) {
  return request('/evaluate', {
    method: 'POST',
    body: JSON.stringify({ password, userId, feedbackType: 'both' }),
  })
}

export async function getPatterns() {
  return request('/patterns')
}
