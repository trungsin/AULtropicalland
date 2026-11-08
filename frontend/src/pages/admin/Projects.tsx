import { ArrowLeft, Image, LoaderCircle, SquarePen, Star, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import ProjectFormDialog, {
  emptyProjectForm,
  type ProjectFormState,
} from '@/components/admin/projects/ProjectFormDialog'
import { api, uploadImage } from '@/lib/api'
import { toast } from '@/hooks/use-toast'
import type { Project } from '@/types'

export default function Projects() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [projects, setProjects] = useState<Project[]>([])
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Project | null>(null)
  const [mainImageFile, setMainImageFile] = useState<File | null>(null)
  const [mainImagePreview, setMainImagePreview] = useState('')
  const [galleryFiles, setGalleryFiles] = useState<File[]>([])
  const [galleryPreviews, setGalleryPreviews] = useState<string[]>([])
  const [form, setForm] = useState<ProjectFormState>(emptyProjectForm())

  const loadProjects = async () => {
    try {
      const data = await api.get<Project[]>('/projects?all=true')
      setProjects(data)
    } catch (error) {
      console.error('Error loading projects:', error)
      toast({ title: 'Lỗi', description: 'Không thể tải dự án', variant: 'destructive' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadProjects()
  }, [])

  const resetForm = () => {
    setForm(emptyProjectForm())
    setEditing(null)
    setMainImageFile(null)
    setMainImagePreview('')
    setGalleryFiles([])
    setGalleryPreviews([])
  }

  const handleMainImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 5242880) {
      toast({ title: 'Lỗi', description: 'Kích thước file không được vượt quá 5MB', variant: 'destructive' })
      return
    }
    setMainImageFile(file)
    const url = URL.createObjectURL(file)
    setMainImagePreview(url)
  }

  const handleGallerySelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).filter(file => {
      if (file.size > 5242880) {
        toast({ title: 'Lỗi', description: `File ${file.name} quá lớn (>5MB)`, variant: 'destructive' })
        return false
      }
      return true
    })
    setGalleryFiles(prev => [...prev, ...files])
    const urls = files.map(file => URL.createObjectURL(file))
    setGalleryPreviews(prev => [...prev, ...urls])
  }

  const handleRemoveGalleryImage = (index: number) => {
    setGalleryFiles(files => files.filter((_, i) => i !== index))
    setGalleryPreviews(previews => previews.filter((_, i) => i !== index))
  }

  const uploadMainImage = async (): Promise<string | null> => {
    if (!mainImageFile) return null
    setUploading(true)
    try {
      return await uploadImage(mainImageFile, 'project-images')
    } catch (error) {
      console.error('Error uploading image:', error)
      toast({ title: 'Lỗi', description: 'Không thể upload ảnh', variant: 'destructive' })
      return null
    } finally {
      setUploading(false)
    }
  }

  const uploadGalleryImages = async (): Promise<string[]> => {
    if (galleryFiles.length === 0) return []
    const urls: string[] = []
    for (const file of galleryFiles) {
      try {
        urls.push(await uploadImage(file, 'project-images'))
      } catch (error) {
        console.error('Error uploading gallery image:', error)
      }
    }
    return urls
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title || !form.category || !form.year) {
      toast({ title: 'Lỗi', description: 'Vui lòng điền đầy đủ thông tin bắt buộc', variant: 'destructive' })
      return
    }
    setSaving(true)
    try {
      let imageUrl = editing?.image_url || ''
      let galleryImages = editing?.gallery_images || []
      if (mainImageFile) {
        const uploadedUrl = await uploadMainImage()
        if (uploadedUrl) {
          const previousUrl = editing?.image_url
          imageUrl = uploadedUrl
          if (previousUrl) {
            await api.delete('/uploads', { url: previousUrl }).catch(() => undefined)
          }
        } else {
          setSaving(false)
          return
        }
      }
      if (galleryFiles.length > 0) {
        const uploadedGallery = await uploadGalleryImages()
        galleryImages = [...galleryImages, ...uploadedGallery]
      }
      if (!imageUrl && !editing) {
        toast({ title: 'Lỗi', description: 'Vui lòng chọn ảnh cho dự án', variant: 'destructive' })
        setSaving(false)
        return
      }
      const payload = { ...form, image_url: imageUrl, gallery_images: galleryImages }
      if (editing) {
        await api.put(`/projects/${editing.id}`, payload)
        toast({ title: 'Thành công', description: 'Đã cập nhật dự án' })
      } else {
        await api.post('/projects', payload)
        toast({ title: 'Thành công', description: 'Đã thêm dự án mới' })
      }
      setDialogOpen(false)
      resetForm()
      await loadProjects()
    } catch (error) {
      console.error('Error saving project:', error)
      toast({ title: 'Lỗi', description: 'Không thể lưu dự án', variant: 'destructive' })
    } finally {
      setSaving(false)
    }
  }

  const openEdit = (project: Project) => {
    setEditing(project)
    setForm({
      title: project.title,
      subtitle: project.subtitle || '',
      category: project.category,
      year: project.year,
      description: project.description || '',
      details: project.details || '',
      client: project.client || '',
      location: project.location || '',
      area: project.area || '',
      project_size: project.project_size || '',
      construction_cost: project.construction_cost || '',
      completion_date: project.completion_date || '',
      architect: project.architect || '',
      contractor: project.contractor || '',
      status: project.status,
      featured: project.featured,
      display_order: project.display_order,
    })
    setMainImagePreview(project.image_url)
    setGalleryPreviews(project.gallery_images || [])
    setDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm('Bạn có chắc muốn xóa dự án này?')) return
    try {
      await api.delete(`/projects/${id}`)
      toast({ title: 'Thành công', description: 'Đã xóa dự án' })
      await loadProjects()
    } catch (error) {
      console.error('Error deleting project:', error)
      toast({ title: 'Lỗi', description: 'Không thể xóa dự án', variant: 'destructive' })
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoaderCircle className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  return (
    <main className="flex-1 py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <Button variant="ghost" onClick={() => navigate('/admin')} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Quay lại Dashboard
        </Button>
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Quản Lý Dự Án</h1>
            <p className="text-muted-foreground">Thêm, sửa, xóa dự án và upload ảnh</p>
          </div>
          <ProjectFormDialog
            open={dialogOpen}
            onOpenChange={open => {
              setDialogOpen(open)
              if (!open) resetForm()
            }}
            editing={editing}
            form={form}
            onFormChange={setForm}
            mainImagePreview={mainImagePreview}
            onMainImageSelect={handleMainImageSelect}
            galleryPreviews={galleryPreviews}
            onGallerySelect={handleGallerySelect}
            onRemoveGalleryImage={handleRemoveGalleryImage}
            saving={saving}
            uploading={uploading}
            onSubmit={handleSubmit}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(project => (
            <Card key={project.id} className="overflow-hidden">
              <div className="relative aspect-video">
                <img src={project.image_url} alt={project.title} className="w-full h-full object-cover" />
                {project.featured && (
                  <div className="absolute top-2 right-2 bg-primary text-primary-foreground p-1 rounded">
                    <Star className="h-4 w-4" />
                  </div>
                )}
              </div>
              <CardHeader>
                <CardTitle className="text-lg">{project.title}</CardTitle>
                {project.subtitle && <CardDescription>{project.subtitle}</CardDescription>}
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Loại:</span>
                    <span>{project.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Năm:</span>
                    <span>{project.year}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Trạng thái:</span>
                    <span className={project.status === 'published' ? 'text-green-600' : 'text-yellow-600'}>
                      {project.status}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm" onClick={() => openEdit(project)} className="flex-1">
                    <SquarePen className="h-4 w-4 mr-1" />
                    Sửa
                  </Button>
                  <Button variant="destructive" size="sm" onClick={() => handleDelete(project.id)} className="flex-1">
                    <Trash2 className="h-4 w-4 mr-1" />
                    Xóa
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        {projects.length === 0 && (
          <Card className="p-12">
            <div className="text-center text-muted-foreground">
              <Image className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Chưa có dự án nào. Nhấn "Thêm Dự Án" để bắt đầu.</p>
            </div>
          </Card>
        )}
      </div>
    </main>
  )
}
