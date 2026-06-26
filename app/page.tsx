import Navbar from '@/components/nav/Navbar'
import HeroSection from '@/components/hero/HeroSection'
import FeatureSection from '@/components/features/FeatureSection'
import PricingSection from '@/components/pricing/PricingSection'
import TestimonialSection from '@/components/social-proof/TestimonialSection'
import Footer from '@/components/footer/Footer'

export default function Page() {
  return (
    <>
      <header role="banner">
        <Navbar />
      </header>
      <main id="main-content">
        <HeroSection />
        <FeatureSection />
        <PricingSection />
        <TestimonialSection />
      </main>
      <footer role="contentinfo">
        <Footer />
      </footer>
    </>
  )
}
