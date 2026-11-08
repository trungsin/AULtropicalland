import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { useSetting } from '@/lib/settings'
import type { ContactAddress, ContactContent } from '@/types'
import { InquiryForm } from '@/components/contact/InquiryForm'

const defaultContact: ContactContent = {
  title: 'Liên Hệ',
  description: 'Sẵn sàng bắt đầu dự án tiếp theo? Chúng tôi rất muốn được nghe từ bạn. Điền vào biểu mẫu bên dưới và chúng tôi sẽ phản hồi trong vòng 24 giờ.',
  addresses: [{ title: 'Văn Phòng Chính', address: '123 Đường Bạch Đằng, Quận Hải Châu, Thành Phố Đà Nẵng, Việt Nam', location: '16.0544,108.2022' }],
  phone: '+84 236 3XXX XXX',
  email: 'info@aul-tropical.com',
  emergencyPhone: '+84 90 XXX XXXX',
}

const team = [
  { name: 'Nguyễn Văn A', nameEn: 'Mr. Nguyen Van A', role: 'Lead Architect', roleVi: 'Kiến Trúc Sư Trưởng', email: 'nguyen.a@aul-tropical.com', phone: '+84 90 123 4567', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80', specialty: 'Architecture & BIM Coordination' },
  { name: 'Trần Thị B', nameEn: 'Ms. Tran Thi B', role: 'Urban Planner', roleVi: 'Quy Hoạch Sư', email: 'tran.b@aul-tropical.com', phone: '+84 90 234 5678', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80', specialty: 'Master Planning & Development' },
  { name: 'Lê Văn C', nameEn: 'Mr. Le Van C', role: 'Landscape Architect', roleVi: 'Kiến Trúc Sư Cảnh Quan', email: 'le.c@aul-tropical.com', phone: '+84 90 345 6789', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80', specialty: 'Landscape Design & Sustainability' },
]

const officeHours = [
  { day: 'Monday - Friday', dayVi: 'Thứ Hai - Thứ Sáu', hours: '8:00 AM - 6:00 PM' },
  { day: 'Saturday', dayVi: 'Thứ Bảy', hours: '9:00 AM - 5:00 PM' },
  { day: 'Sunday', dayVi: 'Chủ Nhật', hours: 'Closed / Nghỉ' },
]

// Keyless Google Maps embed (the original used a shared third-party API key).
function mapEmbedUrl(address: ContactAddress): string {
  const location = address.location || address.address
  return `https://maps.google.com/maps?q=${encodeURIComponent(location)}&z=15&output=embed`
}

export default function Contact() {
  const contact = useSetting('contact_content', defaultContact)

  return (
    <div className="min-h-screen">
      <section className="relative pt-32 pb-20 bg-band">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground mb-6">{contact.title}</h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-body leading-relaxed">{contact.description}</p>
          </div>
        </div>
      </section>
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto"><InquiryForm /></div>
        </div>
      </section>
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">Địa Điểm Của Chúng Tôi</h2>
            <p className="text-base text-muted-foreground font-body leading-relaxed">Ghé thăm văn phòng của chúng tôi để thảo luận về dự án của bạn</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {(contact.addresses || []).map((address, index) => (
              <Card key={index} className="overflow-hidden bg-card border-border">
                <div className="relative w-full h-[250px]">
                  <iframe src={mapEmbedUrl(address)} width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title={address.title} className="grayscale hover:grayscale-0 transition-all duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-sm flex items-center justify-center flex-shrink-0"><MapPin className="w-5 h-5 text-primary" /></div>
                    <div><h4 className="font-heading font-semibold text-foreground text-lg mb-1">{address.title}</h4><p className="text-sm text-muted-foreground font-body leading-relaxed">{address.address}</p></div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-2xl font-heading font-bold text-foreground">Thông Tin Liên Hệ</h3>
              <Card className="p-6 bg-card border-border">
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-sm flex items-center justify-center flex-shrink-0"><Phone className="w-5 h-5 text-primary" /></div>
                    <div><h4 className="font-body font-semibold text-foreground mb-1">Điện Thoại</h4><p className="text-sm text-muted-foreground font-body">{contact.phone}</p></div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-sm flex items-center justify-center flex-shrink-0"><Mail className="w-5 h-5 text-primary" /></div>
                    <div><h4 className="font-body font-semibold text-foreground mb-1">Email</h4><p className="text-sm text-muted-foreground font-body">{contact.email}</p></div>
                  </div>
                </div>
              </Card>
            </div>
            <div className="space-y-6 animate-fade-in-delayed">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">Giờ Làm Việc</h2>
              <Card className="p-6 bg-card border-border">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-10 h-10 bg-primary/10 rounded-sm flex items-center justify-center flex-shrink-0"><Clock className="w-5 h-5 text-primary" /></div>
                  <div><h4 className="font-body font-semibold text-foreground mb-1">Giờ Văn Phòng</h4><p className="text-sm text-muted-foreground font-body">Chúng tôi sẵn sàng hỗ trợ trong những giờ này</p></div>
                </div>
                <div className="space-y-3">
                  {officeHours.map((entry, index) => (
                    <div key={index} className="flex justify-between items-center py-3 border-b border-border last:border-0">
                      <div><div className="text-sm font-body font-medium text-foreground">{entry.day}</div><div className="text-xs text-muted-foreground font-body italic">{entry.dayVi}</div></div>
                      <div className="text-sm font-body text-muted-foreground">{entry.hours}</div>
                    </div>
                  ))}
                </div>
              </Card>
              <Card className="p-6 bg-primary text-primary-foreground">
                <h3 className="text-xl font-heading font-semibold mb-3">Dự Án Khẩn Cấp?</h3>
                <p className="text-sm text-primary-foreground/90 font-body mb-4 leading-relaxed">Đối với các yêu cầu dự án khẩn cấp hoặc tình huống khẩn cấp tại công trường, vui lòng liên hệ đường dây khẩn cấp:</p>
                <div className="flex items-center gap-3 p-4 bg-white/10 rounded-sm"><Phone className="w-5 h-5" /><span className="text-lg font-body font-semibold">{contact.emergencyPhone}</span></div>
                <p className="text-xs text-primary-foreground/70 font-body mt-3">Sẵn có 24/7 cho khách hàng hiện có với dự án đang hoạt động</p>
              </Card>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">Đội Ngũ Của Chúng Tôi</h2>
            <p className="text-lg text-muted-foreground font-body leading-relaxed">Kết nối trực tiếp với các kiến trúc sư và quy hoạch sư chính cho các yêu cầu cụ thể của dự án</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <Card key={member.email} className="overflow-hidden hover-lift bg-card border-border group" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="relative aspect-square overflow-hidden">
                  <img src={member.image} alt={member.nameEn} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4"><h3 className="text-xl font-heading font-semibold text-white mb-1">{member.name}</h3><p className="text-sm text-white/80 font-body">{member.nameEn}</p></div>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <div className="text-sm text-primary font-body font-medium mb-1">{member.role}</div>
                    <div className="text-xs text-muted-foreground font-body italic mb-2">{member.roleVi}</div>
                    <div className="text-xs text-muted-foreground font-body">{member.specialty}</div>
                  </div>
                  <div className="pt-4 border-t border-border space-y-2">
                    <a href={`mailto:${member.email}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-fast font-body group/link">
                      <Mail className="w-4 h-4 flex-shrink-0 group-hover/link:translate-x-0.5 transition-transform" /><span className="truncate">{member.email}</span>
                    </a>
                    <a href={`tel:${member.phone}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-fast font-body group/link">
                      <Phone className="w-4 h-4 flex-shrink-0 group-hover/link:translate-x-0.5 transition-transform" /><span>{member.phone}</span>
                    </a>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground text-center mb-12">Trước Khi Liên Hệ</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6 bg-card border-border">
                <h3 className="text-lg font-heading font-semibold text-foreground mb-3">Tư Vấn Ban Đầu</h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">Buổi tư vấn đầu tiên của chúng tôi là miễn phí. Chúng tôi sẽ thảo luận về tầm nhìn dự án, yêu cầu, tiến độ và ngân sách để xác định cách tốt nhất phục vụ bạn.</p>
              </Card>
              <Card className="p-6 bg-card border-border">
                <h3 className="text-lg font-heading font-semibold text-foreground mb-3">Tiến Độ Dự Án</h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">Các dự án thông thường mất 3-12 tháng từ ý tưởng ban đầu đến tài liệu cuối cùng, tùy thuộc vào độ phức tạp và phạm vi. Chúng tôi sẽ cung cấp tiến độ chi tiết trong buổi tư vấn.</p>
              </Card>
              <Card className="p-6 bg-card border-border">
                <h3 className="text-lg font-heading font-semibold text-foreground mb-3">Tài Liệu Cần Chuẩn Bị</h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">Khảo sát địa điểm, tài liệu bất động sản, hiện trạng và bất kỳ tài liệu tham khảo nào bạn muốn chúng tôi xem xét. Chúng tôi cũng có thể giúp sắp xếp khảo sát nếu cần.</p>
              </Card>
              <Card className="p-6 bg-card border-border">
                <h3 className="text-lg font-heading font-semibold text-foreground mb-3">Thời Gian Phản Hồi</h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">Chúng tôi phản hồi tất cả các yêu cầu trong vòng 24 giờ trong ngày làm việc. Đối với các vấn đề khẩn cấp, vui lòng gọi trực tiếp văn phòng.</p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
