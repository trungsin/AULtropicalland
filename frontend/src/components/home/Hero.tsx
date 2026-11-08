import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useSetting } from '@/lib/settings'
import type { HeroContent } from '@/types'
import { DEFAULT_HERO_IMAGE, useHeroImages } from './hero-images'

const SLIDE_MS = 6000

const defaultHero: HeroContent = {
  title: 'ARCHITECTURE.\nURBAN.\nLANDSCAPE.',
  subtitle: 'Tạo ra những không gian đặc biệt thông qua thiết kế sáng tạo và kỹ thuật chuyên sâu',
  buttonPrimary: 'Xem Dự Án',
  buttonSecondary: 'Tìm Hiểu Thêm',
}

export function Hero() {
  const hero = useSetting('hero_content', defaultHero)
  const lines = hero.title.split('\n')
  const images = useHeroImages()
  // Dead image URLs (e.g. a removed Unsplash photo) are dropped so the rotation never shows an empty slide.
  const [broken, setBroken] = useState<string[]>([])
  const working = images.filter(src => !broken.includes(src))
  const slides = working.length ? working : [DEFAULT_HERO_IMAGE]
  const [current, setCurrent] = useState(0)

  // Cross-fade through the (already shuffled) featured-project images; static for reduced-motion users.
  useEffect(() => {
    setCurrent(index => index % slides.length)
    if (slides.length < 2 || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setCurrent(index => (index + 1) % slides.length), SLIDE_MS)
    return () => window.clearInterval(timer)
  }, [slides.length])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-800/55 to-neutral-700/40 z-10" />
        {slides.map((src, index) => (
          <img
            key={src}
            src={src}
            alt={index === current ? 'Dự án tiêu biểu - A.U.L Tropical Land' : ''}
            aria-hidden={index !== current}
            onError={() => setBroken(list => (list.includes(src) ? list : [...list, src]))}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1500ms] ease-in-out ${index === current ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
      </div>
      <div className="container mx-auto px-4 z-20 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-white leading-tight">
            {lines.map((line, i) => <span key={i}>{line}{i < lines.length - 1 && <br />}</span>)}
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-body max-w-2xl mx-auto animate-fade-in-delayed">{hero.subtitle}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-delayed">
            <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 font-medium group">
              <Link to="/portfolio">
                {hero.buttonPrimary}
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 font-medium">
              <Link to="/about">{hero.buttonSecondary}</Link>
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  )
}

export default Hero
