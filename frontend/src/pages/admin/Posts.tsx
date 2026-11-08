import { ArrowLeft, Image, LoaderCircle, SquarePen, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import PostFormDialog, { emptyPostForm, type PostFormState } from '@/components/admin/posts/PostFormDialog'
import { postCategoryLabels } from '@/components/news/post-meta'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from '@/hooks/use-toast'
import { api, uploadImage } from '@/lib/api'
import type { Post, Project } from '@/types'

const MAX_IMAGE_SIZE = 10 * 1024 * 1024
const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

interface PendingImage { file: File; preview: string }

function imageError(file: File): string | null {
  if (!IMAGE_TYPES.includes(file.type)) return `${file.name}: chỉ hỗ trợ ảnh JPG, PNG, WebP hoặc GIF`
  if (file.size > MAX_IMAGE_SIZE) return `${file.name}: ảnh không được vượt quá 10MB`
  return null
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Vui lòng thử lại.'
}

export default function Posts() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [posts, setPosts] = useState<Post[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Post | null>(null)
  const [form, setForm] = useState<PostFormState>(emptyPostForm)
  const [coverFile, setCoverFile] = useState<PendingImage | null>(null)
  const [existingGallery, setExistingGallery] = useState<string[]>([])
  const [galleryFiles, setGalleryFiles] = useState<PendingImage[]>([])

  const loadPosts = async () => {
    try {
      setPosts(await api.get<Post[]>('/posts?all=true'))
    } catch (error) {
      toast({ title: 'Lỗi', description: `Không thể tải bài viết: ${errorMessage(error)}`, variant: 'destructive' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadPosts()
    api.get<Project[]>('/projects?all=true')
      .then(setProjects)
      .catch(error => toast({ title: 'Lỗi', description: `Không thể tải dự án liên quan: ${errorMessage(error)}`, variant: 'destructive' }))
    // Data is fetched once when the admin page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const resetForm = () => {
    if (coverFile) URL.revokeObjectURL(coverFile.preview)
    galleryFiles.forEach(image => URL.revokeObjectURL(image.preview))
    setCoverFile(null)
    setGalleryFiles([])
    setExistingGallery([])
    setEditing(null)
    setForm(emptyPostForm())
  }

  const openEdit = (post: Post) => {
    resetForm()
    setEditing(post)
    setForm({
      title: post.title,
      category: post.category,
      published_at: post.published_at.slice(0, 10),
      project_id: post.project_id || '',
      excerpt: post.excerpt,
      content: post.content,
      status: post.status,
    })
    setExistingGallery(post.gallery_images || [])
    setDialogOpen(true)
  }

  const onCoverSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    const problem = imageError(file)
    if (problem) {
      toast({ title: 'Ảnh không hợp lệ', description: problem, variant: 'destructive' })
      return
    }
    if (coverFile) URL.revokeObjectURL(coverFile.preview)
    setCoverFile({ file, preview: URL.createObjectURL(file) })
  }

  const onGallerySelect = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    event.target.value = ''
    const accepted: PendingImage[] = []
    for (const file of files) {
      const problem = imageError(file)
      if (problem) {
        toast({ title: 'Ảnh không hợp lệ', description: problem, variant: 'destructive' })
      } else {
        accepted.push({ file, preview: URL.createObjectURL(file) })
      }
    }
    setGalleryFiles(previous => [...previous, ...accepted])
  }

  const onRemoveGalleryImage = (index: number) => {
    if (index < existingGallery.length) {
      setExistingGallery(previous => previous.filter((_, imageIndex) => imageIndex !== index))
    } else {
      const pendingIndex = index - existingGallery.length
      URL.revokeObjectURL(galleryFiles[pendingIndex].preview)
      setGalleryFiles(previous => previous.filter((_, imageIndex) => imageIndex !== pendingIndex))
    }
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form.title.trim() || !form.content.trim() || !form.category || !form.published_at) {
      toast({ title: 'Lỗi', description: 'Vui lòng điền tiêu đề, chuyên mục, ngày đăng và nội dung.', variant: 'destructive' })
      return
    }
    setSaving(true)
    const uploaded: string[] = []
    try {
      let coverImage = editing?.cover_image || ''
      if (coverFile) {
        coverImage = await uploadImage(coverFile.file, 'post-images')
        uploaded.push(coverImage)
      }
      const galleryImages = [...existingGallery]
      for (const image of galleryFiles) {
        const url = await uploadImage(image.file, 'post-images')
        uploaded.push(url)
        galleryImages.push(url)
      }
      const payload = {
        ...form,
        title: form.title.trim(),
        excerpt: form.excerpt.trim(),
        content: form.content.trim(),
        project_id: form.project_id || null,
        published_at: new Date(`${form.published_at}T00:00:00.000Z`).toISOString(),
        cover_image: coverImage,
        gallery_images: galleryImages,
      }
      if (editing) {
        await api.put(`/posts/${editing.id}`, payload)
      } else {
        await api.post('/posts', payload)
      }
      const retained = new Set([coverImage, ...galleryImages])
      const previous = editing ? [editing.cover_image, ...editing.gallery_images] : []
      const removed = [...new Set(previous.filter(url => url && !retained.has(url)))]
      const cleanup = await Promise.allSettled(removed.map(url => api.delete('/uploads', { url })))
      if (cleanup.some(result => result.status === 'rejected')) {
        toast({ title: 'Lưu ý', description: 'Đã lưu bài viết nhưng không thể dọn một số ảnh cũ. Vui lòng thử lại sau.', variant: 'destructive' })
      }
      toast({ title: 'Thành công', description: editing ? 'Đã cập nhật bài viết' : 'Đã thêm bài viết' })
      setDialogOpen(false)
      resetForm()
      await loadPosts()
    } catch (error) {
      const cleanup = await Promise.allSettled(uploaded.map(url => api.delete('/uploads', { url })))
      toast({
        title: 'Lỗi',
        description: `Không thể lưu bài viết: ${errorMessage(error)}${cleanup.some(result => result.status === 'rejected') ? ' Một số ảnh vừa tải lên không thể dọn.' : ''}`,
        variant: 'destructive',
      })
    } finally {
      setSaving(false)
    }
  }

  const onDelete = async (post: Post) => {
    if (!window.confirm(`Bạn có chắc muốn xóa bài viết "${post.title}"?`)) return
    try {
      // The posts endpoint removes the post's cover and gallery files along with its record.
      await api.delete(`/posts/${post.id}`)
      toast({ title: 'Thành công', description: 'Đã xóa bài viết' })
      await loadPosts()
    } catch (error) {
      toast({ title: 'Lỗi', description: `Không thể xóa bài viết: ${errorMessage(error)}`, variant: 'destructive' })
    }
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><LoaderCircle className="h-8 w-8 animate-spin" /></div>
  }

  return (
    <main className="flex-1 py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <Button variant="ghost" onClick={() => navigate('/admin')} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />Quay lại Dashboard
        </Button>
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Quản Lý Tin Tức</h1>
            <p className="text-muted-foreground">Thêm, sửa và xóa bài viết</p>
          </div>
          <PostFormDialog
            open={dialogOpen}
            onOpenChange={open => { if (saving) return; setDialogOpen(open); if (!open) resetForm() }}
            editing={editing}
            form={form}
            onFormChange={setForm}
            projects={projects}
            coverPreview={coverFile?.preview || editing?.cover_image || ''}
            onCoverSelect={onCoverSelect}
            galleryPreviews={[...existingGallery, ...galleryFiles.map(image => image.preview)]}
            onGallerySelect={onGallerySelect}
            onRemoveGalleryImage={onRemoveGalleryImage}
            saving={saving}
            onSubmit={onSubmit}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map(post => (
            <Card key={post.id} className="overflow-hidden">
              <div className="aspect-video bg-muted">
                {post.cover_image
                  ? <img src={post.cover_image} alt={post.title} loading="lazy" className="w-full h-full object-cover" />
                  : <div className="w-full h-full flex items-center justify-center"><Image className="h-10 w-10 text-muted-foreground" /></div>}
              </div>
              <CardHeader><CardTitle className="text-lg">{post.title}</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between gap-2"><span className="text-muted-foreground">Chuyên mục:</span><span>{postCategoryLabels[post.category]}</span></div>
                  <div className="flex justify-between gap-2"><span className="text-muted-foreground">Ngày đăng:</span><span>{new Date(post.published_at).toLocaleDateString('vi-VN', { timeZone: 'UTC' })}</span></div>
                  <div className="flex justify-between gap-2"><span className="text-muted-foreground">Trạng thái:</span><span className={post.status === 'published' ? 'text-green-700' : 'text-amber-700'}>{post.status === 'published' ? 'Đã đăng' : 'Bản nháp'}</span></div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm" className="flex-1" onClick={() => openEdit(post)}><SquarePen className="h-4 w-4 mr-1" />Sửa</Button>
                  <Button variant="destructive" size="sm" className="flex-1" onClick={() => onDelete(post)}><Trash2 className="h-4 w-4 mr-1" />Xóa</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        {posts.length === 0 && <Card className="p-12 text-center text-muted-foreground"><Image className="h-12 w-12 mx-auto mb-4 opacity-50" /><p>Chưa có bài viết nào. Nhấn "Thêm Bài Viết" để bắt đầu.</p></Card>}
      </div>
    </main>
  )
}
