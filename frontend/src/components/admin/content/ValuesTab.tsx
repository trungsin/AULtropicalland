import { Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { CoreValue } from '@/types'
import SaveButton from './SaveButton'

export default function ValuesTab({
  value,
  onChange,
  saving,
  onSave,
}: {
  value: CoreValue[]
  onChange: (value: CoreValue[]) => void
  saving: boolean
  onSave: () => void
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Giá Trị Cốt Lõi</CardTitle>
        <CardDescription>Chỉnh sửa các giá trị cốt lõi hiển thị trên trang Về Chúng Tôi</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {(value || []).map((item, index) => (
          <div className="border rounded-lg p-4 space-y-4 relative" key={index}>
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 text-destructive hover:text-destructive"
              onClick={() => onChange(value.filter((_, i) => i !== index))}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Tiêu đề</Label>
                <Input
                  value={item.title}
                  onChange={e => {
                    const next = [...value]
                    next[index] = { ...item, title: e.target.value }
                    onChange(next)
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label>Icon (Building2, Lightbulb, Users, Award)</Label>
                <Input
                  value={item.icon}
                  onChange={e => {
                    const next = [...value]
                    next[index] = { ...item, icon: e.target.value }
                    onChange(next)
                  }}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Mô tả</Label>
              <Textarea
                value={item.description}
                onChange={e => {
                  const next = [...value]
                  next[index] = { ...item, description: e.target.value }
                  onChange(next)
                }}
                rows={3}
              />
            </div>
          </div>
        ))}
        <Button variant="outline" onClick={() => onChange([...value, { icon: 'Building2', title: '', description: '' }])}>
          <Plus className="h-4 w-4 mr-2" />
          Thêm giá trị
        </Button>
        <div className="pt-4">
          <SaveButton saving={saving} onClick={onSave} />
        </div>
      </CardContent>
    </Card>
  )
}
