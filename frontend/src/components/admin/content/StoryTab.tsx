import { LoaderCircle, Plus, Trash2, Upload } from 'lucide-react'
import { useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { OurStoryContent } from '@/types'
import SaveButton from './SaveButton'

export default function StoryTab({
  value,
  onChange,
  saving,
  onSave,
  uploading,
  onUploadImage,
}: {
  value: OurStoryContent
  onChange: (value: OurStoryContent) => void
  saving: boolean
  onSave: () => void
  uploading: boolean
  onUploadImage: (file: File) => void
}) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  return (
    <Card>
      <CardHeader>
        <CardTitle>Câu Chuyện Của Chúng Tôi</CardTitle>
        <CardDescription>Chỉnh sửa nội dung phần giới thiệu câu chuyện công ty trên trang Về Chúng Tôi</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Tiêu đề</Label>
          <Input value={value.title} onChange={e => onChange({ ...value, title: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>Hình ảnh</Label>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <Input
                value={value.image}
                onChange={e => onChange({ ...value, image: e.target.value })}
                placeholder="URL hình ảnh hoặc tải lên"
              />
            </div>
            <div>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                id="story-image-upload"
                ref={fileInputRef}
                onChange={e => {
                  const file = e.target.files?.[0]
                  if (file) onUploadImage(file)
                }}
              />
              <Button variant="outline" onClick={() => fileInputRef.current?.click()} disabled={uploading}>
                {uploading ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Upload className="h-4 w-4 mr-2" />
                    Tải ảnh
                  </>
                )}
              </Button>
            </div>
          </div>
          {value.image && <img src={value.image} alt="Preview" className="w-40 h-24 object-cover rounded-md mt-2" />}
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Đoạn văn</Label>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onChange({ ...value, paragraphs: [...(value.paragraphs || []), ''] })}
            >
              <Plus className="h-4 w-4 mr-2" />
              Thêm đoạn
            </Button>
          </div>
          {(value.paragraphs || []).map((paragraph, index) => (
            <div className="relative" key={index}>
              <Textarea
                value={paragraph}
                onChange={e => {
                  const paragraphs = [...(value.paragraphs || [])]
                  paragraphs[index] = e.target.value
                  onChange({ ...value, paragraphs })
                }}
                rows={3}
                placeholder={`Đoạn văn ${index + 1}`}
              />
              {(value.paragraphs || []).length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute top-1 right-1 text-destructive hover:text-destructive"
                  onClick={() => onChange({ ...value, paragraphs: (value.paragraphs || []).filter((_, i) => i !== index) })}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
        </div>
        <SaveButton saving={saving} onClick={onSave} />
      </CardContent>
    </Card>
  )
}
