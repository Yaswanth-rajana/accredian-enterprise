import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { TrackRecord } from '@/components/sections/TrackRecord'
import { Partnerships } from '@/components/sections/Partnerships'
import { AccredianEdge } from '@/components/sections/AccredianEdge'
import { DomainExpertise } from '@/components/sections/DomainExpertise'
import { CourseSegmentation } from '@/components/sections/CourseSegmentation'
import { TargetAudience } from '@/components/sections/TargetAudience'
import { CatFramework } from '@/components/sections/CatFramework'
import { DeliveryProcess } from '@/components/sections/DeliveryProcess'
import { Testimonials } from '@/components/sections/Testimonials'
import { FAQ } from '@/components/sections/FAQ'
import { CTABanner } from '@/components/sections/CTABanner'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div id="home"><Hero /></div>
      <div id="stats"><TrackRecord /></div>
      <div id="clients"><Partnerships /></div>
      <div id="edge"><AccredianEdge /></div>
      <DomainExpertise />
      <CourseSegmentation />
      <TargetAudience />
      <div id="cat"><CatFramework /></div>
      <div id="how-it-works"><DeliveryProcess /></div>
      <div id="faqs"><FAQ /></div>
      <div id="testimonials"><Testimonials /></div>
      <CTABanner />
      <Footer />
    </main>
  )
}