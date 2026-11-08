import { Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { ContactContent } from '@/types'
import SaveButton from './SaveButton'

export default function ContactTab({
  value,
  onChange,
  saving,
  onSave,
}: {
  value: ContactContent
  onChange: (value: ContactContent) => void
  saving: boolean
  onSave: () => void
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Nội dung Liên Hệ</CardTitle>
        <CardDescription>Chỉnh sửa thông tin liên hệ hiển thị trên trang</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="contact-title">Tiêu đề</Label>
          <Input id="contact-title" value={value.title} onChange={e => onChange({ ...value, title: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-description">Mô tả</Label>
          <Textarea
            id="contact-description"
            value={value.description}
            onChange={e => onChange({ ...value, description: e.target.value })}
            rows={3}
          />
        </div>
        <div className="space-y-4 border-b pb-6">
          <div className="flex items-center justify-between">
            <Label className="text-base font-semibold">Địa chỉ</Label>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                onChange({ ...value, addresses: [...(value.addresses || []), { title: '', address: '', location: '' }] })
              }
            >
              <Plus className="h-4 w-4 mr-2" />
              Thêm địa chỉ
            </Button>
          </div>
          {(value.addresses || []).map((address, index) => (
            <div className="border rounded-lg p-4 space-y-3 relative" key={index}>
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 text-destructive hover:text-destructive"
                onClick={() => onChange({ ...value, addresses: (value.addresses || []).filter((_, i) => i !== index) })}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
              <div className="space-y-2">
                <Label>Tiêu đề (VD: Văn Phòng Chính, Showroom,...)</Label>
                <Input
                  value={address.title}
                  onChange={e => {
                    const addresses = [...value.addresses]
                    addresses[index] = { ...address, title: e.target.value }
                    onChange({ ...value, addresses })
                  }}
                  placeholder="Văn Phòng Chính"
                />
              </div>
              <div className="space-y-2">
                <Label>Địa chỉ đầy đủ</Label>
                <Textarea
                  value={address.address}
                  onChange={e => {
                    const addresses = [...(value.addresses || [])]
                    addresses[index] = { ...address, address: e.target.value }
                    onChange({ ...value, addresses })
                  }}
                  rows={2}
                  placeholder="123 Đường ABC, Quận XYZ, Thành Phố..."
                />
              </div>
              <div className="space-y-2">
                <Label>Tọa độ / Location (cho Google Maps)</Label>
                <Input
                  value={address.location || ''}
                  onChange={e => {
                    const addresses = [...(value.addresses || [])]
                    addresses[index] = { ...address, location: e.target.value }
                    onChange({ ...value, addresses })
                  }}
                  placeholder="VD: 16.0544,108.2022 hoặc tên địa điểm"
                />
                <p className="text-xs text-muted-foreground">
                  Nhập tọa độ (vĩ độ,kinh độ) hoặc tên địa điểm chính xác trên Google Maps
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="contact-phone">Số điện thoại</Label>
            <Input id="contact-phone" value={value.phone} onChange={e => onChange({ ...value, phone: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-email">Email</Label>
            <Input
              id="contact-email"
              type="email"
              value={value.email}
              onChange={e => onChange({ ...value, email: e.target.value })}
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="emergency-phone">Số điện thoại khẩn cấp</Label>
          <Input
            id="emergency-phone"
            value={value.emergencyPhone}
            onChange={e => onChange({ ...value, emergencyPhone: e.target.value })}
          />
        </div>
        <SaveButton saving={saving} onClick={onSave} />
      </CardContent>
    </Card>
  )
}
