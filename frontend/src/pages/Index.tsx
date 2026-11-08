import { Hero } from '@/components/home/Hero'
import { ServicesSection } from '@/components/home/ServicesSection'
import { FeaturedProjects } from '@/components/home/FeaturedProjects'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ServicesSection />
      <FeaturedProjects />
    </main>
  )
}
