import { Hero } from '@/components/services/Hero'
import { ServiceDetail } from '@/components/services/ServiceDetail'
import { ProcessSteps } from '@/components/services/ProcessSteps'
import { Disciplines } from '@/components/services/Disciplines'
import { TechnologyProfile } from '@/components/services/TechnologyProfile'
import { Cta } from '@/components/services/Cta'
import { serviceDetails } from '@/components/services/serviceData'

export default function Services() {
  return (
    <>
      <Hero />
      {serviceDetails.map((service, index) => <ServiceDetail key={service.id} service={service} index={index} />)}
      <ProcessSteps />
      <Disciplines />
      <TechnologyProfile />
      <Cta />
    </>
  )
}
