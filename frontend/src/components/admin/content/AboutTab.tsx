import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { AboutContent } from '@/types'
import SaveButton from './SaveButton'

export default function AboutTab({
  value,
  onChange,
  saving,
  onSave,
}: {
  value: AboutContent
  onChange: (value: AboutContent) => void
  saving: boolean
  onSave: () => void
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Nội dung Về Chúng Tôi</CardTitle>
        <CardDescription>Chỉnh sửa thông tin công ty và số liệu thống kê</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="about-title">Tiêu đề</Label>
          <Input id="about-title" value={value.title} onChange={e => onChange({ ...value, title: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="about-description">Mô tả ngắn</Label>
          <Textarea
            id="about-description"
            value={value.description}
            onChange={e => onChange({ ...value, description: e.target.value })}
            rows={3}
          />
        </div>
        <div className="space-y-3">
          <Label>Thống kê</Label>
          {(value.stats || []).map((stat, index) => (
            <div className="grid grid-cols-2 gap-4" key={index}>
              <Input
                placeholder="Giá trị (vd: 15+)"
                value={stat.value}
                onChange={e => {
                  const stats = [...(value.stats || [])]
                  stats[index] = { ...stat, value: e.target.value }
                  onChange({ ...value, stats })
                }}
              />
              <Input
                placeholder="Nhãn (vd: Năm Kinh Nghiệm)"
                value={stat.label}
                onChange={e => {
                  const stats = [...(value.stats || [])]
                  stats[index] = { ...stat, label: e.target.value }
                  onChange({ ...value, stats })
                }}
              />
            </div>
          ))}
        </div>
        <SaveButton saving={saving} onClick={onSave} />
      </CardContent>
    </Card>
  )
}
