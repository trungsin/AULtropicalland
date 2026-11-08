import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Posts from '@/pages/admin/Posts'
import type { Post, Project } from '@/types'

// Upload lifecycle of the post editor: old files are deleted only after a successful save,
// and files uploaded during a failed save are cleaned up (no orphaned or lost images).
const { get, post, put, remove, upload, toast } = vi.hoisted(() => ({
  get: vi.fn(), post: vi.fn(), put: vi.fn(), remove: vi.fn(), upload: vi.fn(), toast: vi.fn(),
}))
vi.mock('@/lib/api', () => ({ api: { get, post, put, delete: remove }, uploadImage: upload }))
vi.mock('@/hooks/use-toast', () => ({ toast, useToast: () => ({ toast }) }))

const savedPost: Post = {
  id: 'post-1', slug: 'bai-viet-cu', title: 'Bài viết cũ', category: 'construction',
  excerpt: 'Mô tả cũ', content: 'Nội dung cũ', cover_image: '/uploads/post-images/old-cover.jpg',
  gallery_images: ['/uploads/post-images/old-gallery.jpg'], project_id: 'project-1',
  status: 'draft', published_at: '2026-11-08T00:00:00.000Z', created_at: '2026-11-08T00:00:00.000Z', updated_at: '2026-11-08T00:00:00.000Z',
}
const relatedProject = { id: 'project-1', title: 'Dự án A' } as Project
const imageFile = () => new File(['image'], 'new.png', { type: 'image/png' })

async function openEditor() {
  render(<MemoryRouter><Posts /></MemoryRouter>)
  await screen.findByText('Bài viết cũ')
  fireEvent.click(screen.getByRole('button', { name: 'Sửa' }))
}

beforeEach(() => {
  vi.clearAllMocks()
  vi.stubGlobal('URL', class extends URL {
    static createObjectURL = vi.fn(() => 'blob:preview')
    static revokeObjectURL = vi.fn()
  })
  get.mockImplementation((path: string) => {
    if (path === '/posts?all=true') return Promise.resolve([savedPost])
    if (path === '/projects?all=true') return Promise.resolve([relatedProject])
    throw new Error(`Unexpected path: ${path}`)
  })
  upload.mockResolvedValue('/uploads/post-images/new-cover.png')
  post.mockResolvedValue({})
  put.mockResolvedValue({})
  remove.mockResolvedValue({})
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('post editor uploads', () => {
  it('replaces images and deletes the old uploads only after a successful save', async () => {
    const calls: string[] = []
    put.mockImplementation(async () => { calls.push('save') })
    remove.mockImplementation(async () => { calls.push('remove') })
    await openEditor()
    fireEvent.change(screen.getByLabelText('Ảnh bìa'), { target: { files: [imageFile()] } })
    fireEvent.click(screen.getByRole('button', { name: 'Xóa ảnh thư viện 1' }))
    fireEvent.click(screen.getByRole('button', { name: 'Cập nhật' }))
    await waitFor(() => expect(put).toHaveBeenCalledWith('/posts/post-1', expect.objectContaining({
      project_id: 'project-1', gallery_images: [], cover_image: '/uploads/post-images/new-cover.png',
    })))
    await waitFor(() => expect(remove).toHaveBeenCalledTimes(2))
    expect(calls).toEqual(['save', 'remove', 'remove'])
    expect(remove).toHaveBeenCalledWith('/uploads', { url: savedPost.cover_image })
    expect(remove).toHaveBeenCalledWith('/uploads', { url: savedPost.gallery_images[0] })
  })

  it('removes newly uploaded files when saving fails and keeps the existing images', async () => {
    put.mockRejectedValue(new Error('Save failed'))
    await openEditor()
    fireEvent.change(screen.getByLabelText('Ảnh bìa'), { target: { files: [imageFile()] } })
    fireEvent.click(screen.getByRole('button', { name: 'Cập nhật' }))
    await waitFor(() => expect(remove).toHaveBeenCalledWith('/uploads', { url: '/uploads/post-images/new-cover.png' }))
    expect(remove).not.toHaveBeenCalledWith('/uploads', { url: savedPost.cover_image })
    expect(toast).toHaveBeenCalledWith(expect.objectContaining({ variant: 'destructive' }))
  })
})
