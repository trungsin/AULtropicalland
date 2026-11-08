import { useEffect, useRef, useState } from 'react'
import { api, ApiError } from './api'
import type { ContactContent } from '../types'

export function normalizeContactContent(value: ContactContent): ContactContent {
  return value.addresses?.length || !value.address
    ? value
    : { ...value, addresses: [{ title: 'Văn Phòng Chính', address: value.address }] }
}

export function useSetting<T>(key: string, defaultValue: T): T {
  const [value, setValue] = useState(defaultValue)
  const fallback = useRef(defaultValue)
  fallback.current = defaultValue
  useEffect(() => {
    let active = true
    setValue(fallback.current)
    api.get<{ key: string; value: T }>(`/settings/${encodeURIComponent(key)}`)
      .then(result => {
        if (active && result.value != null) setValue(key === 'contact_content'
          ? normalizeContactContent(result.value as unknown as ContactContent) as T : result.value)
      })
      .catch(error => { if (!(error instanceof ApiError && error.status === 404)) console.error(`Failed to load setting ${key}`, error) })
    return () => { active = false }
  }, [key])
  return value
}
