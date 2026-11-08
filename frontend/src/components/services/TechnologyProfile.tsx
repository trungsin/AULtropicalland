import { Download, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { COMPANY_PROFILE } from '@/data/company-profile'

// Software groups the team works with (replaces the former "Tại Sao Chọn BIM?" section).
const toolGroups = [
  { badge: '2D', title: 'Hồ Sơ Kỹ Thuật Chuẩn Xác', description: 'AutoCAD, Civil 3D cho bản vẽ thiết kế, hạ tầng và hồ sơ trình thẩm định, cấp phép.' },
  { badge: 'BIM', title: 'Mô Hình Thông Tin Công Trình', description: 'Revit cho các dự án cần phối hợp đa bộ môn và kiểm soát xung đột trước khi thi công.' },
  { badge: '3D', title: 'Diễn Họa Trực Quan', description: 'SketchUp, Lumion, D5 Render giúp chủ đầu tư hình dung dự án và ra quyết định nhanh hơn.' },
]

export function TechnologyProfile() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground">Công Nghệ & Phần Mềm</h2>
              <p className="text-base text-muted-foreground font-body leading-relaxed">Chúng tôi kết hợp linh hoạt nhiều phần mềm chuyên ngành và lựa chọn công cụ phù hợp với từng dự án, từ hồ sơ kỹ thuật đến diễn họa, để đảm bảo độ chính xác, phối hợp hiệu quả và hình ảnh thuyết phục.</p>
              <div className="space-y-4">
                {toolGroups.map(group => (
                  <div key={group.title} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-heading font-bold text-primary">{group.badge}</span>
                    </div>
                    <div>
                      <h4 className="font-body font-semibold text-foreground mb-1">{group.title}</h4>
                      <p className="text-sm text-muted-foreground font-body">{group.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <Card className="p-8 bg-primary text-primary-foreground">
              <FileText className="w-12 h-12 mb-6" />
              <h3 className="text-2xl font-heading font-semibold mb-4">Hồ Sơ Năng Lực 2026</h3>
              <p className="text-sm text-primary-foreground/90 font-body leading-relaxed mb-6">Thông tin công ty, lĩnh vực hoạt động, đội ngũ và các dự án tiêu biểu của A.U.L Tropical Land.</p>
              <Button asChild variant="secondary" className="w-full bg-white text-primary hover:bg-white/90 group">
                <a href={COMPANY_PROFILE.url} download={COMPANY_PROFILE.downloadName}>
                  <Download className="w-4 h-4 mr-2 group-hover:translate-y-0.5 transition-transform" />
                  Tải Hồ Sơ Năng Lực ({COMPANY_PROFILE.sizeLabel})
                </a>
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TechnologyProfile
