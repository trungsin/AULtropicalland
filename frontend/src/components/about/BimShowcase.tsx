import { useSetting } from '@/lib/settings'
import { Card } from '@/components/ui/card'
import { DEFAULT_BIM_CONTENT } from '@/components/admin/content/defaults'
import type { BimContent } from '@/types'

function ProductCard({ product }: { product: BimContent['revit'] }) {
  return (
    <Card className="p-8 hover-lift bg-card border-border">
      <div className="mb-6">
        <img src={product.image} alt={product.title} className="w-full h-48 object-cover rounded-sm mb-4" />
        <h3 className="text-2xl font-heading font-semibold text-foreground mb-3">{product.title}</h3>
        <p className="text-sm text-primary font-body font-medium mb-4">{product.subtitle}</p>
      </div>
      <div className="space-y-3 text-sm text-muted-foreground font-body leading-relaxed">
        <p>{product.description}</p>
        <ul className="space-y-2 ml-4">
          {product.features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </Card>
  )
}

export function BimShowcase() {
  const bim = useSetting('bim_content', DEFAULT_BIM_CONTENT)
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">{bim.sectionTitle}</h2>
          <p className="text-lg text-muted-foreground font-body">{bim.sectionDescription}</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <ProductCard product={bim.revit} />
          <ProductCard product={bim.d5render} />
        </div>
        <div className="bg-band rounded-sm p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-heading font-semibold text-primary text-center mb-8">{bim.benefitsTitle}</h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            {bim.benefits.map((benefit, index) => (
              <div key={index}>
                <div className="text-3xl font-heading font-bold text-primary mb-2">{benefit.value}</div>
                <p className="text-sm text-muted-foreground font-body">{benefit.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default BimShowcase
