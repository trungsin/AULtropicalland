import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { api } from '@/lib/api'
import type { Project } from '@/types'

export function FeaturedProjects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    api.get<Project[]>('/projects?featured=true&limit=4')
      .then(data => { if (active) setProjects(data) })
      .catch(error => console.error('Error loading projects:', error))
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  return (
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-4">Dự Án Tiêu Biểu</h2>
            <p className="text-lg text-muted-foreground font-body">Tuyển chọn các công trình gần đây của chúng tôi về kiến trúc, quy hoạch đô thị và thiết kế cảnh quan</p>
          </div>
          <Button variant="outline" className="group">
            Xem Tất Cả Dự Án
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
        {loading ? (
          <div className="text-center py-12"><p className="text-muted-foreground">Đang tải dự án...</p></div>
        ) : projects.length === 0 ? (
          <div className="text-center py-12"><p className="text-muted-foreground">Chưa có dự án nào được đánh dấu nổi bật.</p></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
            {projects.map((project, index) => (
              <button
                key={project.id}
                onClick={() => { window.location.href = `/project/${project.id}` }}
                className="group relative aspect-[4/3] overflow-hidden cursor-pointer animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <img src={project.image_url} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-body text-base font-normal leading-tight group-hover:text-primary-light transition-fast">{project.subtitle || project.title}</h3>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default FeaturedProjects
