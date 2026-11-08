import { ArrowRight, CircleCheck, Download } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { COMPANY_PROFILE } from '@/data/company-profile'
import type { ServiceDetailData } from './serviceData'

export function ServiceDetail({ service, index }: { service: ServiceDetailData; index: number }) {
  const Icon = service.icon
  const reversed = index % 2 === 1
  return (
    <section className={`py-24 ${index % 2 === 0 ? 'bg-background' : 'bg-muted'}`}>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className={`space-y-6 ${reversed ? 'lg:order-2' : ''}`}>
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <Badge variant="outline" className="text-primary border-primary">{service.titleVi}</Badge>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground">{service.title}</h2>
            <p className="text-base text-muted-foreground font-body leading-relaxed">{service.description}</p>
            <p className="text-sm text-muted-foreground font-body italic leading-relaxed">{service.descriptionVi}</p>
            <Separator className="my-6" />
            <div className="space-y-3">
              <h3 className="text-lg font-heading font-semibold text-foreground">Những Gì Chúng Tôi Cung Cấp</h3>
              <div className="grid gap-2">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-3">
                    <CircleCheck className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                    <span className="text-sm text-muted-foreground font-body">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 pt-4">
              <span className="text-sm font-body text-muted-foreground">Đủ điều kiện cho:</span>
              {service.grades.map(grade => <Badge key={grade} variant="secondary">{grade}</Badge>)}
            </div>
          </div>
          <div className={reversed ? 'lg:order-1' : ''}>
            <Card className="p-8 bg-card border-border">
              <h3 className="text-2xl font-heading font-semibold text-foreground mb-6">Loại Dự Án & Năng Lực</h3>
              <ul className="space-y-4">
                {service.capabilities.map((capability, capabilityIndex) => (
                  <li key={capabilityIndex} className="flex items-start gap-3 group">
                    <ArrowRight className="w-5 h-5 text-primary flex-shrink-0 mt-0.5 group-hover:translate-x-1 transition-transform" />
                    <span className="text-sm text-muted-foreground font-body leading-relaxed">{capability}</span>
                  </li>
                ))}
              </ul>
              <Button asChild variant="outline" className="w-full mt-8 group">
                <a href={COMPANY_PROFILE.url} download={COMPANY_PROFILE.downloadName}>
                  <Download className="w-4 h-4 mr-2 group-hover:translate-y-0.5 transition-transform" />
                  Tải Tài Liệu Năng Lực
                </a>
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServiceDetail
