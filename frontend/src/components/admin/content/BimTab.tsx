import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { BimContent } from '@/types'
import SaveButton from './SaveButton'

export default function BimTab({
  value,
  onChange,
  saving,
  onSave,
}: {
  value: BimContent
  onChange: (value: BimContent) => void
  saving: boolean
  onSave: () => void
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Nội dung Công Nghệ & Phần Mềm</CardTitle>
        <CardDescription>Trang Giới thiệu: hai nhóm phần mềm (thiết kế & hồ sơ, diễn họa & trình bày) và giá trị mang lại</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4 border-b pb-6">
          <h3 className="font-semibold">Tiêu đề Section</h3>
          <div className="space-y-2">
            <Label>Tiêu đề chính</Label>
            <Input value={value.sectionTitle} onChange={e => onChange({ ...value, sectionTitle: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label>Mô tả</Label>
            <Textarea
              value={value.sectionDescription}
              onChange={e => onChange({ ...value, sectionDescription: e.target.value })}
              rows={2}
            />
          </div>
        </div>
        <div className="space-y-4 border-b pb-6">
          <h3 className="font-semibold">Nhóm 1: Thiết kế & hồ sơ kỹ thuật</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Tiêu đề</Label>
              <Input
                value={value.revit.title}
                onChange={e => onChange({ ...value, revit: { ...value.revit, title: e.target.value } })}
              />
            </div>
            <div className="space-y-2">
              <Label>Subtitle</Label>
              <Input
                value={value.revit.subtitle}
                onChange={e => onChange({ ...value, revit: { ...value.revit, subtitle: e.target.value } })}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label>URL hình ảnh</Label>
            <Input
              value={value.revit.image}
              onChange={e => onChange({ ...value, revit: { ...value.revit, image: e.target.value } })}
            />
          </div>
          <div className="space-y-2">
            <Label>Mô tả</Label>
            <Textarea
              value={value.revit.description}
              onChange={e => onChange({ ...value, revit: { ...value.revit, description: e.target.value } })}
              rows={2}
            />
          </div>
          <div className="space-y-2">
            <Label>Tính năng (mỗi dòng một tính năng)</Label>
            <Textarea
              value={(value.revit?.features || []).join('\n')}
              onChange={e =>
                onChange({
                  ...value,
                  revit: { ...value.revit, features: e.target.value.split('\n').filter(line => line.trim()) },
                })
              }
              rows={5}
            />
          </div>
        </div>
        <div className="space-y-4 border-b pb-6">
          <h3 className="font-semibold">Nhóm 2: Diễn họa & trình bày</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Tiêu đề</Label>
              <Input
                value={value.d5render.title}
                onChange={e => onChange({ ...value, d5render: { ...value.d5render, title: e.target.value } })}
              />
            </div>
            <div className="space-y-2">
              <Label>Subtitle</Label>
              <Input
                value={value.d5render.subtitle}
                onChange={e => onChange({ ...value, d5render: { ...value.d5render, subtitle: e.target.value } })}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label>URL hình ảnh</Label>
            <Input
              value={value.d5render.image}
              onChange={e => onChange({ ...value, d5render: { ...value.d5render, image: e.target.value } })}
            />
          </div>
          <div className="space-y-2">
            <Label>Mô tả</Label>
            <Textarea
              value={value.d5render.description}
              onChange={e => onChange({ ...value, d5render: { ...value.d5render, description: e.target.value } })}
              rows={2}
            />
          </div>
          <div className="space-y-2">
            <Label>Tính năng (mỗi dòng một tính năng)</Label>
            <Textarea
              value={(value.d5render?.features || []).join('\n')}
              onChange={e =>
                onChange({
                  ...value,
                  d5render: { ...value.d5render, features: e.target.value.split('\n').filter(line => line.trim()) },
                })
              }
              rows={5}
            />
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="font-semibold">Giá trị mang lại</h3>
          <div className="space-y-2">
            <Label>Tiêu đề lợi ích</Label>
            <Input value={value.benefitsTitle} onChange={e => onChange({ ...value, benefitsTitle: e.target.value })} />
          </div>
          {(value.benefits || []).map((benefit, index) => (
            <div className="grid grid-cols-2 gap-4" key={index}>
              <Input
                placeholder="Giá trị (vd: 30%)"
                value={benefit.value}
                onChange={e => {
                  const benefits = [...(value.benefits || [])]
                  benefits[index] = { ...benefit, value: e.target.value }
                  onChange({ ...value, benefits })
                }}
              />
              <Input
                placeholder="Nhãn"
                value={benefit.label}
                onChange={e => {
                  const benefits = [...(value.benefits || [])]
                  benefits[index] = { ...benefit, label: e.target.value }
                  onChange({ ...value, benefits })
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
