import { ArrowRight, CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '@/components/ui/card'
import type { Post } from '@/types'
import { postCategoryLabels, postDate } from './post-meta'

export default function TimelinePostCard({ post }: { post: Post }) {
  const preview = post.excerpt.trim() || `${post.content.trim().slice(0, 200)}${post.content.trim().length > 200 ? '…' : ''}`

  return (
    <article className="relative pl-8 md:pl-12 pb-10 last:pb-0">
      <span aria-hidden="true" className="absolute -left-[9px] top-9 h-4 w-4 rounded-full border-[3px] border-primary bg-background" />
      <Card className="overflow-hidden border-border hover-lift transition-fast">
        <div className={post.cover_image ? 'grid md:grid-cols-[minmax(0,240px)_1fr]' : ''}>
          {post.cover_image && (
            <Link to={`/tin-tuc/${post.slug}`} className="block overflow-hidden aspect-[16/9] md:aspect-auto md:min-h-56" aria-label={`Xem bài viết: ${post.title}`}>
              <img src={post.cover_image} alt={post.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
            </Link>
          )}
          <div className="p-6 md:p-8">
            <div className="mb-4 flex flex-wrap items-center gap-3 text-sm font-body">
              <span className="rounded-sm bg-primary/10 px-3 py-1 text-primary font-medium">{postCategoryLabels[post.category]}</span>
              <span className="inline-flex items-center gap-1.5 text-muted-foreground"><CalendarDays className="h-4 w-4" aria-hidden="true" />{postDate(post.published_at)}</span>
            </div>
            <h3 className="mb-3 text-2xl md:text-3xl font-heading font-bold leading-tight text-foreground">
              <Link to={`/tin-tuc/${post.slug}`} className="hover:text-primary transition-fast">{post.title}</Link>
            </h3>
            <p className="mb-5 font-body leading-relaxed text-muted-foreground line-clamp-3">{preview}</p>
            <Link to={`/tin-tuc/${post.slug}`} className="inline-flex items-center gap-2 font-body font-medium text-primary hover:underline transition-fast">
              Xem chi tiết <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Card>
    </article>
  )
}
