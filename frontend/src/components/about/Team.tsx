import { useSetting } from '@/lib/settings'
import { Card } from '@/components/ui/card'
import type { TeamMember } from '@/types'

const defaultTeam: TeamMember[] = [
  { name: 'Nguyễn Văn A', role: 'Kiến Trúc Sư Trưởng', specialty: 'Kiến Trúc & Điều Phối Hồ Sơ', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80' },
  { name: 'Trần Thị B', role: 'Quy Hoạch Sư', specialty: 'Quy Hoạch Tổng Thể & Phát Triển', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80' },
  { name: 'Lê Văn C', role: 'Kiến Trúc Sư Cảnh Quan', specialty: 'Thiết Kế Cảnh Quan & Bền Vững', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80' },
  { name: 'Phạm Thị D', role: 'Kỹ Sư Thiết Kế & Diễn Họa', specialty: 'CAD, BIM & Diễn Họa 3D', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80' },
]

export function Team() {
  const team = useSetting('team_members', defaultTeam)
  return (
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">Đội Ngũ Của Chúng Tôi</h2>
          <p className="text-lg text-muted-foreground font-body">Những chuyên gia tài năng tận tâm với sự xuất sắc trong thiết kế và thực hiện</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <Card key={member.name} className="overflow-hidden hover-lift bg-card border-border group" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="relative overflow-hidden aspect-square">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading font-semibold text-foreground mb-1">{member.name}</h3>
                <p className="text-sm text-primary font-body font-medium mb-2">{member.role}</p>
                <p className="text-xs text-muted-foreground font-body">{member.specialty}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Team
