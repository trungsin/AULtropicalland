const TOKEN_KEY = 'aultropicalland-admin-token'
export const tokenStorageKey = TOKEN_KEY

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message)
    this.name = 'ApiError'
  }
}

const baseUrl = (import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? 'http://localhost:5000' : '/api')).replace(/\/$/, '')

// Expired/invalid admin session: drop the token and, inside the admin area, go back to login (as the original did).
function handleUnauthorized(): void {
  clearToken()
  if (window.location.pathname.startsWith('/admin')) window.location.assign('/auth')
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  const token = getToken()
  const response = await fetch(`${baseUrl}${path.startsWith('/') ? path : `/${path}`}`, {
    method,
    headers: { ...(body === undefined ? {} : { 'Content-Type': 'application/json' }), ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  })
  if (!response.ok) {
    if (response.status === 401 && token) handleUnauthorized()
    const payload = await response.json().catch(() => null) as { error?: string; message?: string } | null
    throw new ApiError(response.status, payload?.error ?? payload?.message ?? response.statusText)
  }
  return response.status === 204 ? undefined as T : response.json() as Promise<T>
}

export const api = {
  get: <T>(path: string) => request<T>('GET', path),
  post: <T>(path: string, body?: unknown) => request<T>('POST', path, body),
  put: <T>(path: string, body?: unknown) => request<T>('PUT', path, body),
  patch: <T>(path: string, body?: unknown) => request<T>('PATCH', path, body),
  delete: <T>(path: string, body?: unknown) => request<T>('DELETE', path, body),
}

export function getToken(): string | null { return localStorage.getItem(TOKEN_KEY) }
export function setToken(token: string): void { localStorage.setItem(TOKEN_KEY, token) }
export function clearToken(): void { localStorage.removeItem(TOKEN_KEY) }

export async function uploadImage(file: File, bucket: 'project-images' | 'team-images' | 'post-images'): Promise<string> {
  const data = new FormData()
  data.append('file', file)
  const response = await fetch(`${baseUrl}/uploads?bucket=${bucket}`, {
    method: 'POST', headers: { ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}) }, body: data,
  })
  if (!response.ok) {
    if (response.status === 401) handleUnauthorized()
    const payload = await response.json().catch(() => null) as { error?: string } | null
    throw new ApiError(response.status, payload?.error ?? response.statusText)
  }
  return (await response.json() as { url: string }).url
}
