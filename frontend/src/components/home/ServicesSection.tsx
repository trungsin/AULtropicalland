import { useEffect, useState } from 'react'
import { Building2, Map, Trees, type LucideIcon } from 'lucide-react'
import { api } from '@/lib/api'
import type { Service } from '@/types'

const iconMap: Record<string, LucideIcon> = { Building2, Map, Trees }

export function ServicesSection() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    api.get<Service[]>('/services')
      .then(data => { if (active) setServices(data) })
      .catch(error => console.error('Error loading services:', error))
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-6">Chuyên Môn Của Chúng Tôi</h2>
          <p className="text-lg text-muted-foreground font-body">Ba lĩnh vực tích hợp, làm việc hài hòa để tạo ra những không gian đặc biệt</p>
        </div>
        {loading ? (
          <div className="text-center py-12"><p className="text-muted-foreground">Đang tải dịch vụ...</p></div>
        ) : services.length === 0 ? (
          <div className="text-center py-12"><p className="text-muted-foreground">Chưa có dịch vụ nào.</p></div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon] || Building2
              return (
                <div key={service.id} className="group bg-card border border-border rounded-sm p-8 hover-lift" style={{ animationDelay: `${index * 150}ms` }}>
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-sm flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-fast">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-heading font-semibold text-foreground mb-2">{service.title}</h3>
                    <p className="text-sm text-muted-foreground font-body italic mb-4">{service.subtitle}</p>
                  </div>
                  <p className="text-base text-muted-foreground font-body mb-6 leading-relaxed">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start text-sm text-muted-foreground font-body">
                        <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        )}
        <div className="mt-20 bg-band rounded-sm p-8 md:p-12 text-center">
          <h3 className="text-3xl font-heading font-semibold text-primary mb-4">Ứng Dụng Công Nghệ Thiết Kế Hiện Đại</h3>
          <p className="text-base text-muted-foreground font-body max-w-3xl mx-auto leading-relaxed">Chúng tôi kết hợp linh hoạt nhiều phần mềm chuyên ngành, từ hồ sơ kỹ thuật 2D, mô hình BIM đến diễn họa 3D, lựa chọn công cụ phù hợp với từng dự án để đảm bảo độ chính xác, phối hợp hiệu quả và hình ảnh trực quan thuyết phục.</p>
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
