import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Building, Calendar, DollarSign, HardHat, LoaderCircle, MapPin, Ruler, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { toast } from '@/hooks/use-toast'
import { api, ApiError } from '@/lib/api'
import type { Project } from '@/types'
import { ProjectLightbox } from '@/components/portfolio/ProjectLightbox'

export default function ProjectDetail() {
  const { projectId } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [project, setProject] = useState<Project | null>(null)
  const [activeImage, setActiveImage] = useState('')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  useEffect(() => {
    let active = true
    setLoading(true)
    api.get<Project>(`/projects/${projectId}`)
      .then(result => {
        if (!active) return
        const normalized = { ...result, gallery_images: Array.isArray(result.gallery_images) ? result.gallery_images : [] }
        setProject(normalized)
        setActiveImage(normalized.image_url)
      })
      .catch(error => {
        if (!active) return
        console.error('Error loading project:', error)
        const notFound = error instanceof ApiError && error.status === 404
        toast({
          title: notFound ? 'Không tìm thấy' : 'Lỗi',
          description: notFound ? 'Dự án không tồn tại hoặc chưa được công bố' : 'Không thể tải thông tin dự án',
          variant: 'destructive',
        })
        navigate('/portfolio')
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [projectId, navigate])

  if (loading) return <div className="min-h-screen flex items-center justify-center"><LoaderCircle className="h-8 w-8 animate-spin" /></div>
  if (!project) return null

  const gallery = [project.image_url, ...project.gallery_images].filter(Boolean)
  const openLightbox = (index: number) => { setLightboxIndex(index); setLightboxOpen(true) }

  return (
    <div className="min-h-screen">
      <section className="relative pt-32 pb-12 bg-band">
        <div className="container mx-auto px-4">
          <Button variant="ghost" onClick={() => navigate('/portfolio')} className="mb-6"><ArrowLeft className="h-4 w-4 mr-2" />Quay lại danh sách dự án</Button>
          <div className="max-w-4xl animate-fade-in">
            <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-sm text-sm font-medium mb-4">{project.category}</div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-4">{project.title}</h1>
            {project.subtitle && <p className="text-xl md:text-2xl text-muted-foreground font-body">{project.subtitle}</p>}
          </div>
        </div>
      </section>
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-4">
            <div className="relative aspect-video overflow-hidden rounded-sm animate-fade-in cursor-pointer group" onClick={() => openLightbox(gallery.indexOf(activeImage))}>
              <img src={activeImage} alt={project.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">Click để xem full-screen</span>
              </div>
            </div>
            {gallery.length > 1 && (
              <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 animate-fade-in-delayed">
                {gallery.map((image, index) => (
                  <button key={index} onClick={() => setActiveImage(image)} onDoubleClick={() => openLightbox(index)} className={`relative aspect-square overflow-hidden rounded-sm border-2 transition-all hover:scale-105 cursor-pointer ${activeImage === image ? 'border-primary' : 'border-transparent'}`}>
                    <img src={image} alt={`${project.title} - ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
      <section className="py-12 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {project.description && (
                <Card className="p-6 md:p-8">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">Tổng Quan Dự Án</h2>
                  <p className="text-base text-muted-foreground font-body leading-relaxed whitespace-pre-line">{project.description}</p>
                </Card>
              )}
              {project.details && (
                <Card className="p-6 md:p-8">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">Chi Tiết Kỹ Thuật</h2>
                  <p className="text-base text-muted-foreground font-body leading-relaxed whitespace-pre-line">{project.details}</p>
                </Card>
              )}
            </div>
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-xl font-heading font-bold text-foreground mb-4">Thông Tin Dự Án</h3>
                <div className="space-y-4">
                  {project.year && (
                    <div className="flex items-start gap-3"><Calendar className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div><p className="text-sm font-medium text-foreground">Năm thực hiện</p><p className="text-sm text-muted-foreground">{project.year}</p></div></div>
                  )}
                  {project.completion_date && (
                    <div className="flex items-start gap-3"><Calendar className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div><p className="text-sm font-medium text-foreground">Ngày hoàn thành</p><p className="text-sm text-muted-foreground">{project.completion_date}</p></div></div>
                  )}
                  {project.location && (
                    <div className="flex items-start gap-3"><MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div><p className="text-sm font-medium text-foreground">Địa điểm</p><p className="text-sm text-muted-foreground">{project.location}</p></div></div>
                  )}
                  {project.client && (
                    <div className="flex items-start gap-3"><User className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div><p className="text-sm font-medium text-foreground">Khách hàng</p><p className="text-sm text-muted-foreground">{project.client}</p></div></div>
                  )}
                  {(project.area || project.project_size) && (
                    <div className="flex items-start gap-3"><Ruler className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div><p className="text-sm font-medium text-foreground">Diện tích</p><p className="text-sm text-muted-foreground">{project.project_size || project.area}</p></div></div>
                  )}
                  {project.construction_cost && (
                    <div className="flex items-start gap-3"><DollarSign className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div><p className="text-sm font-medium text-foreground">Tổng mức đầu tư</p><p className="text-sm text-muted-foreground">{project.construction_cost}</p></div></div>
                  )}
                  {project.architect && (
                    <div className="flex items-start gap-3"><Building className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div><p className="text-sm font-medium text-foreground">Kiến trúc sư</p><p className="text-sm text-muted-foreground">{project.architect}</p></div></div>
                  )}
                  {project.contractor && (
                    <div className="flex items-start gap-3"><HardHat className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div><p className="text-sm font-medium text-foreground">Nhà thầu</p><p className="text-sm text-muted-foreground">{project.contractor}</p></div></div>
                  )}
                </div>
              </Card>
              <Card className="p-6 bg-primary text-primary-foreground">
                <h3 className="text-xl font-heading font-bold mb-3">Có dự án tương tự?</h3>
                <p className="text-sm text-primary-foreground/90 mb-4">Liên hệ với chúng tôi để được tư vấn và báo giá chi tiết cho dự án của bạn.</p>
                <Button onClick={() => navigate('/contact')} variant="secondary" className="w-full">Liên Hệ Ngay</Button>
              </Card>
            </div>
          </div>
        </div>
      </section>
      <ProjectLightbox images={gallery} initialIndex={lightboxIndex} isOpen={lightboxOpen} onClose={() => setLightboxOpen(false)} projectTitle={project.title} />
    </div>
  )
}
