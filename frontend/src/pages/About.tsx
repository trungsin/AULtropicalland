import { AboutIntro } from '@/components/about/AboutIntro'
import { OurStory } from '@/components/about/OurStory'
import { CoreValues } from '@/components/about/CoreValues'
import { BimShowcase } from '@/components/about/BimShowcase'
import { Team } from '@/components/about/Team'
import { Cta } from '@/components/about/Cta'

export default function About() {
  return (
    <>
      <AboutIntro />
      <OurStory />
      <CoreValues />
      <BimShowcase />
      <Team />
      <Cta />
    </>
  )
}
