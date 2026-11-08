import { LoaderCircle, Plus, X } from 'lucide-react'
import type { ChangeEvent, FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { postCategoryLabels } from '@/components/news/post-meta'
import type { Post, Project } from '@/types'

export interface PostFormState {
  title: string
  category: Post['category']
  published_at: string
  project_id: string
  excerpt: string
  content: string
  status: Post['status']
}

export const emptyPostForm = (): PostFormState => ({
  title: '',
  category: 'news',
  published_at: new Date().toISOString().slice(0, 10),
  project_id: '',
  excerpt: '',
  content: '',
  status: 'published',
})

interface PostFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  editing: Post | null
  form: PostFormState
  onFormChange: (form: PostFormState) => void
  projects: Project[]
  coverPreview: string
  onCoverSelect: (event: ChangeEvent<HTMLInputElement>) => void
  galleryPreviews: string[]
  onGallerySelect: (event: ChangeEvent<HTMLInputElement>) => void
  onRemoveGalleryImage: (index: number) => void
  saving: boolean
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export default function PostFormDialog({
  open, onOpenChange, editing, form, onFormChange, projects, coverPreview, onCoverSelect,
  galleryPreviews, onGallerySelect, onRemoveGalleryImage, saving, onSubmit,
}: PostFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={saving ? undefined : onOpenChange}>
      <DialogTrigger asChild>
        <Button><Plus className="h-4 w-4 mr-2" />Thêm Bài Viết</Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editing ? 'Chỉnh sửa bài viết' : 'Thêm bài viết mới'}</DialogTitle>
          <DialogDescription>Điền nội dung bài viết và chọn ảnh hiển thị.</DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="post-title">Tiêu đề *</Label>
            <Input id="post-title" value={form.title} onChange={event => onFormChange({ ...form, title: event.target.value })} required disabled={saving} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="post-category">Chuyên mục *</Label>
              <Select value={form.category} onValueChange={(category: Post['category']) => onFormChange({ ...form, category })} disabled={saving}>
                <SelectTrigger id="post-category"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="construction">{postCategoryLabels.construction}</SelectItem>
                  <SelectItem value="news">{postCategoryLabels.news}</SelectItem>
                  <SelectItem value="company">{postCategoryLabels.company}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="post-date">Ngày đăng *</Label>
              <Input id="post-date" type="date" value={form.published_at} onChange={event => onFormChange({ ...form, published_at: event.target.value })} required disabled={saving} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="post-project">Dự án liên quan</Label>
            <Select value={form.project_id || 'none'} onValueChange={value => onFormChange({ ...form, project_id: value === 'none' ? '' : value })} disabled={saving}>
              <SelectTrigger id="post-project"><SelectValue placeholder="Không" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Không</SelectItem>
                {projects.map(project => <SelectItem key={project.id} value={project.id}>{project.title}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="post-excerpt">Mô tả ngắn</Label>
            <Textarea id="post-excerpt" rows={3} value={form.excerpt} onChange={event => onFormChange({ ...form, excerpt: event.target.value })} disabled={saving} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="post-content">Nội dung *</Label>
            <Textarea id="post-content" rows={12} value={form.content} onChange={event => onFormChange({ ...form, content: event.target.value })} required disabled={saving} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="post-cover">Ảnh bìa</Label>
            {coverPreview && <img src={coverPreview} alt="Xem trước ảnh bìa" className="w-full h-48 object-cover rounded-md" />}
            <Input id="post-cover" type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={onCoverSelect} disabled={saving} />
            <p className="text-xs text-muted-foreground">Tối đa 10MB mỗi ảnh.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="post-gallery">Thư viện ảnh</Label>
            {galleryPreviews.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {galleryPreviews.map((src, index) => (
                  <div key={`${src}-${index}`} className="relative">
                    <img src={src} alt={`Ảnh thư viện ${index + 1}`} className="w-full h-20 object-cover rounded-md" />
                    <Button type="button" variant="destructive" size="sm" className="absolute top-1 right-1 h-8 w-8 p-0" aria-label={`Xóa ảnh thư viện ${index + 1}`} onClick={() => onRemoveGalleryImage(index)} disabled={saving}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
            <Input id="post-gallery" type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple onChange={onGallerySelect} disabled={saving} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="post-status">Trạng thái</Label>
            <Select value={form.status} onValueChange={(status: Post['status']) => onFormChange({ ...form, status })} disabled={saving}>
              <SelectTrigger id="post-status"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">Bản nháp</SelectItem>
                <SelectItem value="published">Đã đăng</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={saving}>Hủy</Button>
            <Button type="submit" disabled={saving}>
              {saving ? <><LoaderCircle className="h-4 w-4 mr-2 animate-spin" />Đang lưu...</> : editing ? 'Cập nhật' : 'Thêm mới'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
