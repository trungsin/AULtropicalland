import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { HeroContent } from '@/types'
import SaveButton from './SaveButton'

export default function HeroTab({
  value,
  onChange,
  saving,
  onSave,
}: {
  value: HeroContent
  onChange: (value: HeroContent) => void
  saving: boolean
  onSave: () => void
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Nội dung Trang Chủ</CardTitle>
        <CardDescription>Chỉnh sửa banner chính và các nút call-to-action</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="hero-title">Tiêu đề chính</Label>
          <Textarea
            id="hero-title"
            value={value.title}
            onChange={e => onChange({ ...value, title: e.target.value })}
            rows={4}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="hero-subtitle">Mô tả</Label>
          <Textarea
            id="hero-subtitle"
            value={value.subtitle}
            onChange={e => onChange({ ...value, subtitle: e.target.value })}
            rows={3}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="button-primary">Nút chính</Label>
            <Input
              id="button-primary"
              value={value.buttonPrimary}
              onChange={e => onChange({ ...value, buttonPrimary: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="button-secondary">Nút phụ</Label>
            <Input
              id="button-secondary"
              value={value.buttonSecondary}
              onChange={e => onChange({ ...value, buttonSecondary: e.target.value })}
            />
          </div>
        </div>
        <SaveButton saving={saving} onClick={onSave} />
      </CardContent>
    </Card>
  )
}
