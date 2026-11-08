import { LoaderCircle, Plus, Trash2, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { TeamMember } from '@/types'
import SaveButton from './SaveButton'

export default function TeamTab({
  value,
  onChange,
  saving,
  onSave,
  uploadingIndex,
  onUploadImage,
}: {
  value: TeamMember[]
  onChange: (value: TeamMember[]) => void
  saving: boolean
  onSave: () => void
  uploadingIndex: number | null
  onUploadImage: (file: File, index: number) => void
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quản Lý Đội Ngũ</CardTitle>
        <CardDescription>Thêm, sửa, xóa thông tin thành viên trong đội ngũ</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {(value || []).map((member, index) => (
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
                <Label>Họ và tên</Label>
                <Input
                  value={member.name}
                  onChange={e => {
                    const next = [...value]
                    next[index] = { ...member, name: e.target.value }
                    onChange(next)
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label>Chức vụ</Label>
                <Input
                  value={member.role}
                  onChange={e => {
                    const next = [...value]
                    next[index] = { ...member, role: e.target.value }
                    onChange(next)
                  }}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Chuyên môn</Label>
                <Input
                  value={member.specialty}
                  onChange={e => {
                    const next = [...value]
                    next[index] = { ...member, specialty: e.target.value }
                    onChange(next)
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label>Hình ảnh</Label>
                <div className="flex items-center gap-3">
                  <label className="cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={e => {
                        const file = e.target.files?.[0]
                        if (file) onUploadImage(file, index)
                      }}
                    />
                    <div className="flex items-center gap-2 px-4 py-2 border rounded-md hover:bg-accent transition-colors">
                      {uploadingIndex === index ? (
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                      ) : (
                        <Upload className="h-4 w-4" />
                      )}
                      <span className="text-sm">{uploadingIndex === index ? 'Đang tải...' : 'Tải ảnh lên'}</span>
                    </div>
                  </label>
                  {member.image && (
                    <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                      <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
        <Button
          variant="outline"
          onClick={() => onChange([...value, { name: '', role: '', specialty: '', image: '' }])}
          className="w-full"
        >
          <Plus className="h-4 w-4 mr-2" />
          Thêm thành viên
        </Button>
        <SaveButton saving={saving} onClick={onSave} />
      </CardContent>
    </Card>
  )
}
