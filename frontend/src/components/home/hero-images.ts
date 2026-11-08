import { useEffect, useState } from 'react'
import { api } from '@/lib/api'
import type { Project } from '@/types'

export const DEFAULT_HERO_IMAGE = 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1920&q=80'
const MAX_IMAGES = 12

/** Fisher–Yates shuffle (copy) so every page load shows the featured images in a new random order. */
export function shuffle<T>(items: T[], random: () => number = Math.random): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

/** Main + gallery images of featured (published) projects, de-duplicated and shuffled; default photo when none. */
export function useHeroImages(): string[] {
  const [images, setImages] = useState<string[]>([DEFAULT_HERO_IMAGE])

  useEffect(() => {
    let active = true
    api.get<Project[]>('/projects?featured=true')
      .then(projects => {
        // Same photo is often stored at several sizes (?w=800 / ?w=1200): keep one per path.
        const byPath = new Map<string, string>()
        for (const url of projects.flatMap(p => [p.image_url, ...(p.gallery_images ?? [])])) {
          if (url && !byPath.has(url.split('?')[0])) byPath.set(url.split('?')[0], url)
        }
        const urls = [...byPath.values()]
        if (active && urls.length) setImages(shuffle(urls).slice(0, MAX_IMAGES))
      })
      .catch(error => console.error('Error loading hero images:', error))
    return () => { active = false }
  }, [])

  return images
}
