import { LoaderCircle, Plus, X } from 'lucide-react'
import type { FormEvent } from 'react'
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
import type { Service } from '@/types'
import { SERVICE_ICON_OPTIONS } from './service-icons'

export interface ServiceFormState {
  title: string
  subtitle: string
  description: string
  features: string[]
  icon: string
  display_order: number
  active: boolean
}

export function emptyServiceForm(): ServiceFormState {
  return { title: '', subtitle: '', description: '', features: [''], icon: 'Building2', display_order: 0, active: true }
}

export default function ServiceFormDialog({
  open,
  onOpenChange,
  editing,
  form,
  onFormChange,
  saving,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  editing: Service | null
  form: ServiceFormState
  onFormChange: (form: ServiceFormState) => void
  saving: boolean
  onSubmit: (e: FormEvent) => void
}) {
  const updateFeature = (index: number, value: string) => {
    const features = [...form.features]
    features[index] = value
    onFormChange({ ...form, features })
  }
  const addFeature = () => onFormChange({ ...form, features: [...form.features, ''] })
  const removeFeature = (index: number) => {
    const features = form.features.filter((_, i) => i !== index)
    onFormChange({ ...form, features: features.length > 0 ? features : [''] })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Thêm Dịch Vụ
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editing ? 'Chỉnh sửa dịch vụ' : 'Thêm dịch vụ mới'}</DialogTitle>
          <DialogDescription>Điền thông tin dịch vụ</DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Tên dịch vụ (tiếng Việt) *</Label>
            <Input
              id="title"
              value={form.title}
              onChange={e => onFormChange({ ...form, title: e.target.value })}
              placeholder="Kiến Trúc"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="subtitle">Tên dịch vụ (tiếng Anh) *</Label>
            <Input
              id="subtitle"
              value={form.subtitle}
              onChange={e => onFormChange({ ...form, subtitle: e.target.value })}
              placeholder="Architecture"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Mô tả *</Label>
            <Textarea
              id="description"
              value={form.description}
              onChange={e => onFormChange({ ...form, description: e.target.value })}
              rows={4}
              required
            />
          </div>
          <div className="space-y-2">
            <Label>Tính năng</Label>
            {form.features.map((feature, index) => (
              <div className="flex gap-2" key={index}>
                <Input
                  value={feature}
                  onChange={e => updateFeature(index, e.target.value)}
                  placeholder={`Tính năng ${index + 1}`}
                />
                {form.features.length > 1 && (
                  <Button type="button" variant="ghost" size="icon" onClick={() => removeFeature(index)}>
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
            <Button type="button" variant="outline" size="sm" onClick={addFeature}>
              <Plus className="h-4 w-4 mr-2" />
              Thêm tính năng
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="icon">Icon</Label>
              <Select value={form.icon} onValueChange={icon => onFormChange({ ...form, icon })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SERVICE_ICON_OPTIONS.map(option => (
                    <SelectItem value={option.value} key={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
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
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              id="active"
              checked={form.active}
              onCheckedChange={(active: boolean) => onFormChange({ ...form, active })}
            />
            <Label htmlFor="active">Kích hoạt</Label>
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Hủy
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? (
                <>
                  <LoaderCircle className="h-4 w-4 mr-2 animate-spin" />
                  Đang lưu...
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
