import { useSetting } from '@/lib/settings'
import type { AboutContent } from '@/types'

const defaultAbout: AboutContent = {
  title: 'Về A.U.L Tropical Land',
  description: 'Tiên phong trong tương lai của kiến trúc, quy hoạch đô thị và thiết kế cảnh quan thông qua sự đổi mới, chuyên môn và công nghệ thiết kế hiện đại.',
  stats: [
    { value: '15+', label: 'Năm Kinh Nghiệm' },
    { value: '200+', label: 'Dự Án Hoàn Thành' },
    { value: '50+', label: 'Khách Hàng Hài Lòng' },
    { value: '100%', label: 'Ứng Dụng Công Nghệ Thiết Kế' },
  ],
}

export function AboutIntro() {
  const about = useSetting('about_content', defaultAbout)
  return (
    <>
      <section className="relative pt-32 pb-20 bg-band">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground mb-6">{about.title}</h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-body leading-relaxed">{about.description}</p>
          </div>
        </div>
      </section>
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {about.stats.map((stat, index) => (
              <div key={stat.label} className="text-center animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="text-4xl md:text-5xl font-heading font-bold mb-2">{stat.value}</div>
                <div className="text-sm md:text-base font-body text-primary-foreground/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default AboutIntro
