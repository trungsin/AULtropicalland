import { createElement, Fragment, type ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { api, clearToken, getToken, setToken } from './api'

export { getToken, setToken, clearToken }

// Token payload is base64url JSON `{ role, exp }` (backend/middleware/admin-auth.js); expired tokens count as logged out.
export function isAuthenticated(): boolean {
  const token = getToken()
  if (!token) return false
  try {
    const payload = JSON.parse(atob(token.split('.')[0].replace(/-/g, '+').replace(/_/g, '/'))) as { exp?: unknown }
    if (typeof payload.exp === 'number' && payload.exp * 1000 > Date.now()) return true
  } catch {
    // malformed token: fall through and clear it
  }
  clearToken()
  return false
}

export async function login(email: string, password: string): Promise<{ token: string; user: { email: string } }> {
  const result = await api.post<{ token: string; user: { email: string } }>('/auth/login', { email, password })
  setToken(result.token)
  return result
}

export function logout(): void { clearToken() }

export function RequireAdmin({ children }: { children: ReactNode }) {
  const location = useLocation()
  return isAuthenticated() ? createElement(Fragment, null, children) : createElement(Navigate, { to: '/auth', state: { from: location }, replace: true })
}
