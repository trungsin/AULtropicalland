import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { LoaderCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { api } from '@/lib/api'
import type { Project, ProjectCategory } from '@/types'

type CategoryFilter = 'All' | ProjectCategory
const categories: CategoryFilter[] = ['All', 'Architecture', 'Urban Planning', 'Landscape']
const categoryLabels: Record<CategoryFilter, string> = { All: 'Tất Cả', Architecture: 'Kiến Trúc', 'Urban Planning': 'Quy Hoạch', Landscape: 'Cảnh Quan' }

export default function Portfolio() {
  const [category, setCategory] = useState<CategoryFilter>('All')
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    api.get<Project[]>('/projects')
      .then(result => { if (active) setProjects(result) })
      .catch(error => console.error('Error loading projects:', error))
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const filtered = category === 'All' ? projects : projects.filter(project => project.category === category)

  return (
    <div className="min-h-screen">
      <section className="relative pt-32 pb-20 bg-band">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground mb-6">Danh Mục Dự Án</h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-body leading-relaxed">Khám phá đa dạng các dự án kiến trúc, quy hoạch đô thị và cảnh quan được thực hiện với độ chính xác và sự đổi mới</p>
          </div>
        </div>
      </section>
      <section className="py-12 bg-background border-b border-border sticky top-20 z-40 backdrop-blur-sm bg-background/95">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(option => (
              <Button key={option} variant={category === option ? 'default' : 'outline'} onClick={() => setCategory(option)} className="min-w-[120px] transition-fast">{categoryLabels[option]}</Button>
            ))}
          </div>
          <div className="text-center mt-6"><p className="text-sm text-muted-foreground font-body">Hiển thị {filtered.length} dự án</p></div>
        </div>
      </section>
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="flex justify-center py-12"><LoaderCircle className="h-8 w-8 animate-spin" /></div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12"><p className="text-muted-foreground">Không tìm thấy dự án nào.</p></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
              {filtered.map((project, index) => (
                <Link key={project.id} to={`/project/${project.id}`} className="group relative aspect-[4/3] overflow-hidden animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
                  <img src={project.image_url} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="inline-block px-2 py-1 bg-primary/20 backdrop-blur-sm rounded text-xs text-white/90 mb-2">{project.category}</div>
                    <h3 className="text-white font-body text-base font-normal leading-tight group-hover:text-primary-light transition-fast mb-1">{project.subtitle || project.title}</h3>
                    <p className="text-white/60 text-xs font-body">{project.year}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Có Dự Án Trong Đầu?</h2>
          <p className="text-lg md:text-xl text-primary-foreground/90 font-body max-w-2xl mx-auto mb-8">Hãy thảo luận cách chúng tôi có thể biến tầm nhìn của bạn thành hiện thực với chuyên môn về kiến trúc, quy hoạch đô thị và thiết kế cảnh quan.</p>
          <Link to="/contact" className="inline-flex items-center justify-center px-8 py-3 bg-white text-primary hover:bg-white/90 font-body font-medium rounded-sm transition-fast">Bắt Đầu Trò Chuyện</Link>
        </div>
      </section>
    </div>
  )
}
