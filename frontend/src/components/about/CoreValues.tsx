import { useSetting } from '@/lib/settings'
import { Award, Building2, Lightbulb, Users, type LucideIcon } from 'lucide-react'
import { Card } from '@/components/ui/card'
import type { CoreValue } from '@/types'

const iconMap: Record<string, LucideIcon> = { Building2, Lightbulb, Users, Award }

const defaultCoreValues: CoreValue[] = [
  { icon: 'Building2', title: 'Xuất Sắc', description: 'Cung cấp các giải pháp kiến trúc chất lượng cao nhất thông qua sự chú ý tỉ mỉ đến từng chi tiết và tiêu chuẩn chuyên nghiệp.' },
  { icon: 'Lightbulb', title: 'Sáng Tạo', description: 'Ứng dụng công nghệ thiết kế tiên tiến và phương pháp sáng tạo để vượt qua giới hạn.' },
  { icon: 'Users', title: 'Hợp Tác', description: 'Làm việc chặt chẽ với khách hàng, tư vấn và các bên liên quan để đạt được tầm nhìn và mục tiêu chung.' },
  { icon: 'Award', title: 'Chính Trực', description: 'Duy trì tính minh bạch, thực hành đạo đức và cam kết tuân thủ pháp luật trong mọi dự án.' },
]

export function CoreValues() {
  const values = useSetting('core_values', defaultCoreValues)
  return (
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">Giá Trị Cốt Lõi</h2>
          <p className="text-lg text-muted-foreground font-body">Những nguyên tắc định hướng mọi quyết định và dự án chúng tôi thực hiện</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const Icon = iconMap[value.icon] || Building2
            return (
              <Card key={value.title} className="p-6 hover-lift bg-card border-border" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-3">{value.title}</h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">{value.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default CoreValues
