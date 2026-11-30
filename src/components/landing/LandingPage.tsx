import { AnnouncementBar } from './AnnouncementBar'
import { SiteHeader } from './SiteHeader'
import { HeroSection } from './HeroSection'
import { TrustSection } from './TrustSection'
import { GallerySection } from './GallerySection'
import { TestimonialsSection } from './TestimonialsSection'
import { FaqSection } from './FaqSection'
import { FooterSection } from './FooterSection'
import { FloatingWhatsApp } from './FloatingWhatsApp'

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <HeroSection />
        <TrustSection />
        <GallerySection />
        <TestimonialsSection />
        <FaqSection />
      </main>
      <FooterSection />
      <FloatingWhatsApp />
    </div>
  )
}
