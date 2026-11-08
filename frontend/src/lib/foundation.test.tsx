import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { api, ApiError, getToken, setToken } from './api'
import { RequireAdmin } from './auth'
import { normalizeContactContent, useSetting } from './settings'
import Header from '../components/Header'
import type { ContactContent } from '../types'

beforeEach(() => { localStorage.clear() })
afterEach(() => { vi.unstubAllGlobals() })

// Same shape as backend/middleware/admin-auth.js tokens: base64url JSON payload + signature (unchecked client-side).
const fakeToken = (expSeconds: number) =>
  `${btoa(JSON.stringify({ role: 'admin', exp: expSeconds })).replace(/=+$/, '')}.signature`

describe('shared API and authentication', () => {
  it('clears a stale token when the API answers 401', async () => {
    setToken(fakeToken(Date.now() / 1000 + 3600))
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ error: 'Session expired' }), { status: 401 })))
    await expect(api.get('/projects')).rejects.toEqual(new ApiError(401, 'Session expired'))
    expect(getToken()).toBeNull()
  })

  it('lets only unexpired sessions into admin routes', () => {
    const renderGuard = () => render(<MemoryRouter initialEntries={['/admin']}><Routes>
      <Route path="/auth" element={<div>Authentication</div>} />
      <Route path="/admin" element={<RequireAdmin><div>Dashboard</div></RequireAdmin>} />
    </Routes></MemoryRouter>)
    const anonymous = renderGuard()
    expect(screen.getByText('Authentication')).toBeTruthy()
    anonymous.unmount()

    setToken(fakeToken(Date.now() / 1000 - 60))
    const expired = renderGuard()
    expect(screen.getByText('Authentication')).toBeTruthy()
    expect(getToken()).toBeNull()
    expired.unmount()

    setToken(fakeToken(Date.now() / 1000 + 3600))
    renderGuard()
    expect(screen.getByText('Dashboard')).toBeTruthy()
  })
})

describe('site settings and navigation', () => {
  it('upgrades a legacy contact address to addresses[]', () => {
    const legacy = { address: 'Đà Nẵng', phone: '0900', email: 'info@test.vn' } as ContactContent
    expect(normalizeContactContent(legacy).addresses).toEqual([{ title: 'Văn Phòng Chính', address: 'Đà Nẵng' }])
  })

  it('uses the fallback for missing settings and reads existing ones', async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce(new Response(null, { status: 404 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ key: 'hero_content', value: 'Published heading' }), { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)
    function Setting({ fallback }: { fallback: string }) {
      return <div>{useSetting('hero_content', fallback)}</div>
    }
    const first = render(<Setting fallback="Default heading" />)
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1))
    expect(screen.getByText('Default heading')).toBeTruthy()
    first.unmount()
    render(<Setting fallback="Default heading" />)
    await waitFor(() => expect(screen.getByText('Published heading')).toBeTruthy())
  })

  it('opens the mobile menu and closes it after following a link', async () => {
    render(<MemoryRouter><Header /></MemoryRouter>)
    const toggle = screen.getByRole('button', { name: 'Mở menu' })
    await act(async () => { fireEvent.click(toggle) })
    expect(screen.getByRole('button', { name: 'Đóng menu' }).getAttribute('aria-expanded')).toBe('true')
    await act(async () => { fireEvent.click(screen.getAllByRole('link', { name: 'Dịch Vụ' })[1]) })
    expect(screen.getByRole('button', { name: 'Mở menu' })).toBeTruthy()
  })
})
