import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, CalendarDays, LoaderCircle } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ProjectLightbox } from '@/components/portfolio/ProjectLightbox'
import { postCategoryLabels, postDate } from '@/components/news/post-meta'
import { Card } from '@/components/ui/card'
import { api, ApiError } from '@/lib/api'
import type { Post } from '@/types'

export default function NewsDetail() {
  const { slug } = useParams()
  const [post, setPost] = useState<Post | null>(null)
  const [others, setOthers] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  useEffect(() => {
    let active = true
    setLoading(true)
    setPost(null)
    setOthers([])
    setError('')
    setLightboxOpen(false)
    api.get<Post>(`/posts/${encodeURIComponent(slug ?? '')}`)
      .then(result => { if (active) setPost(result) })
      .catch(error => {
        if (!active) return
        setError(error instanceof ApiError && error.status === 404 ? 'Không tìm thấy bài viết.' : 'Không thể tải bài viết. Vui lòng thử lại sau.')
      })
      .finally(() => { if (active) setLoading(false) })
    api.get<Post[]>('/posts?limit=4')
      .then(result => { if (active) setOthers(result) })
      .catch(error => console.error('Error loading related posts:', error))
    return () => { active = false }
  }, [slug])

  if (loading) return <main className="min-h-screen flex items-center justify-center" role="status" aria-label="Đang tải bài viết"><LoaderCircle className="h-8 w-8 animate-spin" /></main>
  if (!post) return (
    <main className="min-h-screen pt-32 pb-20 bg-band text-center px-4">
      <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">{error || 'Không tìm thấy bài viết.'}</h1>
      <Link to="/tin-tuc" className="inline-flex items-center gap-2 text-primary font-body font-medium hover:underline"><ArrowLeft className="h-4 w-4" />Quay lại Tin Tức</Link>
    </main>
  )

  const images = [post.cover_image, ...(post.gallery_images ?? [])].filter(Boolean)
  const otherPosts = others.filter(other => other.id !== post.id).slice(0, 3)
  const openLightbox = (index: number) => { setLightboxIndex(index); setLightboxOpen(true) }

  return (
    <main className="min-h-screen">
      <section className="relative pt-32 pb-12 bg-band">
        <div className="container mx-auto px-4">
          <Link to="/tin-tuc" className="inline-flex items-center gap-2 mb-6 text-sm font-body font-medium text-foreground hover:text-primary transition-fast"><ArrowLeft className="h-4 w-4" />Quay lại Tin Tức</Link>
          <div className="max-w-4xl animate-fade-in">
            <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-sm text-sm font-medium mb-4">{postCategoryLabels[post.category]}</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-4">{post.title}</h1>
            <p className="inline-flex items-center gap-2 text-muted-foreground font-body"><CalendarDays className="h-4 w-4" aria-hidden="true" />{postDate(post.published_at)}</p>
          </div>
        </div>
      </section>
      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          {post.cover_image && (
            <button type="button" onClick={() => openLightbox(0)} className="block w-full mb-10 aspect-video overflow-hidden rounded-sm cursor-pointer group" aria-label={`Xem ảnh bìa: ${post.title}`}>
              <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </button>
          )}
          <article className="max-w-3xl mx-auto font-body text-base md:text-lg leading-relaxed text-foreground">
            {post.excerpt && <p className="mb-8 text-lg md:text-xl text-muted-foreground leading-relaxed">{post.excerpt}</p>}
            {post.content.trim().split(/\n\s*\n/).map((paragraph, index) => <p key={index} className="mb-6 last:mb-0 whitespace-pre-line break-words">{paragraph.trim()}</p>)}
            {post.project_id && (
              <Link to={`/project/${post.project_id}`} className="inline-flex items-center gap-2 mt-8 font-medium text-primary hover:underline transition-fast">Xem dự án liên quan <ArrowRight className="h-4 w-4" /></Link>
            )}
          </article>
          {post.gallery_images?.length > 0 && (
            <div className="mt-16">
              <h2 className="mb-6 font-heading font-bold text-3xl text-foreground">Hình Ảnh Bài Viết</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {post.gallery_images.map((image, index) => (
                  <button key={`${image}-${index}`} type="button" onClick={() => openLightbox(post.cover_image ? index + 1 : index)} aria-label={`Xem ảnh ${index + 1}: ${post.title}`} className="aspect-[4/3] overflow-hidden rounded-sm cursor-pointer group">
                    <img src={image} alt={`${post.title} - ảnh ${index + 1}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      {otherPosts.length > 0 && (
        <section className="py-16 bg-muted" aria-label="Bài viết khác">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-8">Bài viết khác</h2>
            <div className="grid gap-5 md:grid-cols-3">
              {otherPosts.map(other => (
                <Card key={other.id} className="overflow-hidden hover-lift transition-fast">
                  {other.cover_image && <Link to={`/tin-tuc/${other.slug}`} className="block aspect-video overflow-hidden"><img src={other.cover_image} alt={other.title} loading="lazy" className="h-full w-full object-cover" /></Link>}
                  <div className="p-5">
                    <span className="text-sm font-body text-primary">{postCategoryLabels[other.category]} · {postDate(other.published_at)}</span>
                    <h3 className="mt-2 text-xl font-heading font-bold text-foreground"><Link to={`/tin-tuc/${other.slug}`} className="hover:text-primary transition-fast">{other.title}</Link></h3>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}
      <ProjectLightbox images={images} initialIndex={lightboxIndex} isOpen={lightboxOpen} onClose={() => setLightboxOpen(false)} projectTitle={post.title} />
    </main>
  )
}
