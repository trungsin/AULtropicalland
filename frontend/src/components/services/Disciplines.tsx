import { Building2, CircleCheck, Handshake, Map, Route, Trees } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { disciplines, type Discipline } from './serviceData'

const icons: Record<Discipline['icon'], typeof Building2> = { Building2, Map, Trees, Route, Handshake }

// "Lĩnh Vực Hoạt Động": short summary of the five practice areas (replaces the former pricing packages).
export function Disciplines() {
  return (
    <section className="py-24 bg-band">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">Lĩnh Vực Hoạt Động</h2>
          <p className="text-lg text-muted-foreground font-body leading-relaxed">Tư vấn toàn diện từ ý tưởng, hồ sơ pháp lý đến triển khai thi công trên năm lĩnh vực chuyên môn.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
          {disciplines.map(discipline => {
            const Icon = icons[discipline.icon]
            return (
              <Card key={discipline.id} className="p-6 bg-card border-border hover-lift">
                <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-4">{discipline.title}</h3>
                <ul className="space-y-3">
                  {discipline.points.map(point => (
                    <li key={point} className="flex items-start gap-2">
                      <CircleCheck className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground font-body leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Disciplines
