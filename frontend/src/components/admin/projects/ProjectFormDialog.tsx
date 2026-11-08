import { LoaderCircle, Plus } from 'lucide-react'
import type { ChangeEvent, FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import type { Project, ProjectCategory } from '@/types'

export interface ProjectFormState {
  title: string
  subtitle: string
  category: ProjectCategory
  year: string
  description: string
  details: string
  client: string
  location: string
  area: string
  project_size: string
  construction_cost: string
  completion_date: string
  architect: string
  contractor: string
  status: 'draft' | 'published'
  featured: boolean
  display_order: number
}

export function emptyProjectForm(): ProjectFormState {
  return {
    title: '',
    subtitle: '',
    category: 'Architecture',
    year: new Date().getFullYear().toString(),
    description: '',
    details: '',
    client: '',
    location: '',
    area: '',
    project_size: '',
    construction_cost: '',
    completion_date: '',
    architect: '',
    contractor: '',
    status: 'published',
    featured: false,
    display_order: 0,
  }
}

export default function ProjectFormDialog({
  open,
  onOpenChange,
  editing,
  form,
  onFormChange,
  mainImagePreview,
  onMainImageSelect,
  galleryPreviews,
  onGallerySelect,
  onRemoveGalleryImage,
  saving,
  uploading,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  editing: Project | null
  form: ProjectFormState
  onFormChange: (form: ProjectFormState) => void
  mainImagePreview: string
  onMainImageSelect: (e: ChangeEvent<HTMLInputElement>) => void
  galleryPreviews: string[]
  onGallerySelect: (e: ChangeEvent<HTMLInputElement>) => void
  onRemoveGalleryImage: (index: number) => void
  saving: boolean
  uploading: boolean
  onSubmit: (e: FormEvent) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Thêm Dự Án
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editing ? 'Chỉnh sửa dự án' : 'Thêm dự án mới'}</DialogTitle>
          <DialogDescription>Điền thông tin dự án và upload ảnh đại diện</DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="image">Ảnh dự án *</Label>
            <div className="flex flex-col gap-4">
              {mainImagePreview && (
                <img src={mainImagePreview} alt="Preview" className="w-full h-48 object-cover rounded-md" />
              )}
              <Input id="image" type="file" accept="image/*" onChange={onMainImageSelect} disabled={uploading} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="gallery">Gallery (nhiều ảnh)</Label>
            <div className="flex flex-col gap-4">
              {galleryPreviews.length > 0 && (
                <div className="grid grid-cols-4 gap-2">
                  {galleryPreviews.map((src, index) => (
                    <div className="relative" key={index}>
                      <img src={src} alt={`Gallery ${index + 1}`} className="w-full h-20 object-cover rounded-md" />
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        className="absolute top-1 right-1 h-6 w-6 p-0"
                        onClick={() => onRemoveGalleryImage(index)}
                      >
                        ×
                      </Button>
                    </div>
                  ))}
                </div>
              )}
              <Input id="gallery" type="file" accept="image/*" multiple onChange={onGallerySelect} disabled={uploading} />
              <p className="text-xs text-muted-foreground">Chọn nhiều ảnh cho gallery dự án (tối đa 5MB mỗi ảnh)</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Tên dự án *</Label>
              <Input
                id="title"
                value={form.title}
                onChange={e => onFormChange({ ...form, title: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="subtitle">Tên tiếng Việt</Label>
              <Input
                id="subtitle"
                value={form.subtitle}
                onChange={e => onFormChange({ ...form, subtitle: e.target.value })}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category">Loại dự án *</Label>
              <Select
                value={form.category}
                onValueChange={(category: ProjectCategory) => onFormChange({ ...form, category })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Architecture">Architecture</SelectItem>
                  <SelectItem value="Urban Planning">Urban Planning</SelectItem>
                  <SelectItem value="Landscape">Landscape</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="year">Năm *</Label>
              <Input id="year" value={form.year} onChange={e => onFormChange({ ...form, year: e.target.value })} required />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="client">Khách hàng</Label>
              <Input id="client" value={form.client} onChange={e => onFormChange({ ...form, client: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Địa điểm</Label>
              <Input
                id="location"
                value={form.location}
                onChange={e => onFormChange({ ...form, location: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="area">Diện tích</Label>
              <Input id="area" value={form.area} onChange={e => onFormChange({ ...form, area: e.target.value })} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="project_size">Quy mô dự án</Label>
              <Input
                id="project_size"
                value={form.project_size}
                onChange={e => onFormChange({ ...form, project_size: e.target.value })}
                placeholder="Vd: 5.000 m²"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="construction_cost">Tổng mức đầu tư</Label>
              <Input
                id="construction_cost"
                value={form.construction_cost}
                onChange={e => onFormChange({ ...form, construction_cost: e.target.value })}
                placeholder="Vd: 50 tỷ VNĐ"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="completion_date">Ngày hoàn thành</Label>
              <Input
                id="completion_date"
                value={form.completion_date}
                onChange={e => onFormChange({ ...form, completion_date: e.target.value })}
                placeholder="Vd: Tháng 12/2024"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="architect">Kiến trúc sư</Label>
              <Input
                id="architect"
                value={form.architect}
                onChange={e => onFormChange({ ...form, architect: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contractor">Nhà thầu</Label>
              <Input
                id="contractor"
                value={form.contractor}
                onChange={e => onFormChange({ ...form, contractor: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Mô tả ngắn</Label>
            <Textarea
              id="description"
              value={form.description}
              onChange={e => onFormChange({ ...form, description: e.target.value })}
              rows={3}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="details">Chi tiết</Label>
            <Textarea
              id="details"
              value={form.details}
              onChange={e => onFormChange({ ...form, details: e.target.value })}
              rows={4}
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="status">Trạng thái</Label>
              <Select
                value={form.status}
                onValueChange={(status: 'draft' | 'published') => onFormChange({ ...form, status })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="published">Published</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="display_order">Thứ tự hiển thị</Label>
              <Input
                id="display_order"
                type="number"
                value={form.display_order}
                onChange={e => onFormChange({ ...form, display_order: parseInt(e.target.value) || 0 })}
              />
            </div>
            <div className="flex items-center space-x-2 pt-8">
              <Switch
                id="featured"
                checked={form.featured}
                onCheckedChange={(featured: boolean) => onFormChange({ ...form, featured })}
              />
              <Label htmlFor="featured">Nổi bật</Label>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Hủy
            </Button>
            <Button type="submit" disabled={saving || uploading}>
              {saving || uploading ? (
                <>
                  <LoaderCircle className="h-4 w-4 mr-2 animate-spin" />
                  {uploading ? 'Đang upload...' : 'Đang lưu...'}
                </>
              ) : editing ? (
                'Cập nhật'
              ) : (
                'Thêm mới'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

