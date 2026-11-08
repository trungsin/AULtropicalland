import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Building2, Calendar, CircleCheck, MapPin, Ruler } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { staticProjects } from '@/data/static-projects'

export default function PortfolioStaticDetail() {
  const { projectId } = useParams()
  const project = staticProjects.find(entry => entry.id === projectId)

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-heading font-bold mb-4">Project Not Found</h1>
          <Link to="/portfolio"><Button variant="default">Back to Portfolio</Button></Link>
        </div>
      </div>
    )
  }

  const related = staticProjects.filter(entry => entry.category === project.category && entry.id !== project.id).slice(0, 3)

  return (
    <>
      <section className="relative pt-20">
        <div className="relative h-[70vh] overflow-hidden">
          <img src={project.images[0]} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 pb-12">
          <div className="container mx-auto px-4">
            <Link to="/portfolio" className="inline-flex items-center text-white/80 hover:text-white font-body text-sm mb-6 transition-fast"><ArrowLeft className="w-4 h-4 mr-2" />Back to Portfolio</Link>
            <Badge className="mb-4 bg-primary text-primary-foreground">{project.category}</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-3">{project.title}</h1>
            <p className="text-xl md:text-2xl text-white/90 font-body italic">{project.titleVi}</p>
          </div>
        </div>
      </section>
      <section className="py-8 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-start gap-3"><MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
              <div><div className="text-xs text-primary-foreground/70 mb-1 font-body">Location</div><div className="text-sm font-body font-medium">{project.location}</div></div></div>
            <div className="flex items-start gap-3"><Calendar className="w-5 h-5 mt-1 flex-shrink-0" />
              <div><div className="text-xs text-primary-foreground/70 mb-1 font-body">Year</div><div className="text-sm font-body font-medium">{project.year}</div></div></div>
            <div className="flex items-start gap-3"><Building2 className="w-5 h-5 mt-1 flex-shrink-0" />
              <div><div className="text-xs text-primary-foreground/70 mb-1 font-body">Grade</div><div className="text-sm font-body font-medium">{project.grade}</div></div></div>
            <div className="flex items-start gap-3"><Ruler className="w-5 h-5 mt-1 flex-shrink-0" />
              <div><div className="text-xs text-primary-foreground/70 mb-1 font-body">Area</div><div className="text-sm font-body font-medium">{project.area}</div></div></div>
          </div>
        </div>
      </section>
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              <div className="animate-fade-in">
                <h2 className="text-3xl font-heading font-bold text-foreground mb-6">Project Overview</h2>
                <p className="text-base text-muted-foreground font-body leading-relaxed mb-4">{project.description}</p>
                <p className="text-base text-muted-foreground font-body leading-relaxed italic">{project.descriptionVi}</p>
              </div>
              <div className="grid md:grid-cols-2 gap-8 animate-fade-in">
                <Card className="p-6 bg-card border-border">
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-4">The Challenge</h3>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">{project.challenge}</p>
                </Card>
                <Card className="p-6 bg-card border-border">
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-4">Our Solution</h3>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">{project.solution}</p>
                </Card>
              </div>
              <div className="animate-fade-in">
                <h2 className="text-3xl font-heading font-bold text-foreground mb-6">Project Gallery</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {project.images.slice(1).map((image, index) => (
                    <div key={index} className="relative aspect-[4/3] overflow-hidden rounded-sm hover-lift">
                      <img src={image} alt={`${project.title} - Image ${index + 2}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="animate-fade-in">
                <h2 className="text-3xl font-heading font-bold text-foreground mb-6">Key Features</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {project.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CircleCheck className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground font-body leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-8">
                <Card className="p-6 bg-card border-border animate-fade-in">
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-6">Technical Specifications</h3>
                  <div className="space-y-4">
                    {project.specifications.map((spec, index) => (
                      <div key={index} className="border-b border-border pb-4 last:border-0 last:pb-0">
                        <div className="text-xs text-muted-foreground font-body mb-1">{spec.label}</div>
                        <div className="text-sm text-foreground font-body font-medium">{spec.value}</div>
                      </div>
                    ))}
                  </div>
                </Card>
                <Card className="p-6 bg-card border-border animate-fade-in">
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-6">Project Details</h3>
                  <div className="space-y-4">
                    <div><div className="text-xs text-muted-foreground font-body mb-1">Client</div><div className="text-sm text-foreground font-body font-medium">{project.client}</div></div>
                    <div><div className="text-xs text-muted-foreground font-body mb-1">Category</div><Badge variant="outline" className="text-primary border-primary">{project.category}</Badge></div>
                    <div><div className="text-xs text-muted-foreground font-body mb-1">Status</div><div className="text-sm text-foreground font-body font-medium">{parseInt(project.year) >= 2024 ? 'In Progress' : 'Completed'}</div></div>
                  </div>
                </Card>
                <Card className="p-6 bg-primary text-primary-foreground animate-fade-in">
                  <h3 className="text-lg font-heading font-semibold mb-3">Interested in Similar Projects?</h3>
                  <p className="text-sm text-primary-foreground/90 font-body mb-6 leading-relaxed">Contact us to discuss how we can help with your next project.</p>
                  <Link to="/contact"><Button variant="secondary" className="w-full bg-white text-primary hover:bg-white/90">Get in Touch</Button></Link>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-8">Related Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {related.map((entry, index) => (
              <Link key={entry.id} to={`/portfolio/${entry.id}`} className="group bg-card rounded-sm overflow-hidden hover-lift" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={entry.thumbnail} alt={entry.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-heading font-semibold text-foreground group-hover:text-primary transition-fast mb-2">{entry.title}</h3>
                  <p className="text-sm text-muted-foreground font-body">{entry.titleVi}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
