import { useEffect, useState } from 'react'
import { LoaderCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import TimelinePostCard from '@/components/news/TimelinePostCard'
import { postCategoryLabels, postMonth, postMonthKey } from '@/components/news/post-meta'
import { api } from '@/lib/api'
import type { Post, PostCategory } from '@/types'

type CategoryFilter = 'all' | PostCategory
const categories: CategoryFilter[] = ['all', 'construction', 'news', 'company']

export default function News() {
  const [category, setCategory] = useState<CategoryFilter>('all')
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    api.get<Post[]>('/posts')
      .then(result => { if (active) setPosts(result) })
      .catch(error => console.error('Error loading posts:', error))
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const filtered = category === 'all' ? posts : posts.filter(post => post.category === category)
  const groups: { key: string; label: string; posts: Post[] }[] = []
  for (const post of filtered) {
    const key = postMonthKey(post.published_at)
    if (groups[groups.length - 1]?.key !== key) groups.push({ key, label: postMonth(post.published_at), posts: [] })
    groups[groups.length - 1].posts.push(post)
  }

  return (
    <main className="min-h-screen">
      <section className="relative pt-32 pb-20 bg-band">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground mb-6">Tin Tức &amp; Hoạt Động</h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-body leading-relaxed">Theo dõi tiến độ thi công các dự án, cập nhật tin tức ngành và những hoạt động mới nhất của A.U.L Tropical Land.</p>
          </div>
        </div>
      </section>
      <section className="py-12 bg-background border-b border-border sticky top-20 z-40 backdrop-blur-sm bg-background/95" aria-label="Lọc tin tức">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(option => (
              <Button key={option} variant={category === option ? 'default' : 'outline'} onClick={() => setCategory(option)} aria-pressed={category === option} className="min-w-[120px] transition-fast">
                {option === 'all' ? 'Tất Cả' : postCategoryLabels[option]}
              </Button>
            ))}
          </div>
          <div className="text-center mt-6"><p className="text-sm text-muted-foreground font-body">Hiển thị {filtered.length} bài viết</p></div>
        </div>
      </section>
      <section className="py-16 bg-background" aria-label="Dòng thời gian tin tức">
        <div className="container mx-auto px-4 max-w-5xl">
          {loading ? (
            <div className="flex justify-center py-12" role="status" aria-label="Đang tải tin tức"><LoaderCircle className="h-8 w-8 animate-spin" /></div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12"><p className="text-muted-foreground font-body">Chưa có bài viết nào.</p></div>
          ) : groups.map(group => (
            <section key={group.key} className="mb-10 last:mb-0" aria-label={group.label}>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-8">{group.label}</h2>
              <div className="border-l-2 border-primary/30 ml-2">
                {group.posts.map(post => <TimelinePostCard key={post.id} post={post} />)}
              </div>
            </section>
          ))}
        </div>
      </section>
    </main>
  )
}
