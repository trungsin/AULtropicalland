import { Card } from '@/components/ui/card'
import { processSteps } from './serviceData'

export function ProcessSteps() {
  return (
    <section className="py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Quy Trình Thiết Kế</h2>
          <p className="text-lg text-primary-foreground/90 font-body leading-relaxed">Phương pháp tiếp cận có hệ thống đảm bảo chất lượng, hiệu quả và hợp tác ở mọi giai đoạn</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {processSteps.map((step, index) => (
            <Card key={step.number} className="relative p-6 bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/15 transition-fast" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="text-6xl font-heading font-bold text-primary-foreground/20 mb-4">{step.number}</div>
              <h3 className="text-xl font-heading font-semibold text-primary-foreground mb-3">{step.title}</h3>
              <p className="text-sm text-primary-foreground/80 font-body leading-relaxed">{step.description}</p>
              {index < processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary-foreground/30" />
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProcessSteps
