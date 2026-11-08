import { useEffect } from 'react'
import type { LegalDocument } from '@/data/legal/company-legal-info'

// Shared layout for the legal pages (privacy policy, terms of service): gray header band + numbered sections.
export function LegalPage({ document: doc }: { document: LegalDocument }) {
  useEffect(() => { window.scrollTo(0, 0) }, [doc])

  return (
    <div className="min-h-screen">
      <section className="relative pt-32 pb-20 bg-band">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground mb-6">{doc.title}</h1>
            <p className="text-sm text-muted-foreground font-body">Cập nhật lần cuối: {doc.updatedAt}</p>
          </div>
        </div>
      </section>
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <article className="max-w-3xl mx-auto font-body text-foreground">
            <p className="text-lg text-muted-foreground leading-relaxed mb-12">{doc.intro}</p>
            <ol className="space-y-10">
              {doc.sections.map((section, index) => (
                <li key={section.heading}>
                  <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">{index + 1}. {section.heading}</h2>
                  {section.paragraphs?.map(text => <p key={text} className="text-base text-muted-foreground leading-relaxed mb-3">{text}</p>)}
                  {section.items && (
                    <ul className="space-y-2 mb-3">
                      {section.items.map(item => (
                        <li key={item} className="flex items-start text-base text-muted-foreground leading-relaxed">
                          <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full mt-2.5 mr-3 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.note && <p className="text-base text-muted-foreground leading-relaxed">{section.note}</p>}
                </li>
              ))}
            </ol>
          </article>
        </div>
      </section>
    </div>
  )
}

export default LegalPage
