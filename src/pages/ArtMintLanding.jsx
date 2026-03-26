import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'
import Features from '../components/Features'
import PopularNFTs from '../components/PopularNFTs'
import Testimonials from '../components/Testimonials'
import Faq from '../components/Faq'
import Footer from '../components/Footer'
import RevealSection from '../components/RevealSection'

function ArtMintLanding() {
  return (
    <main className="min-h-screen bg-transparent text-white">
      <Hero />
      <RevealSection delay={60}>
        <HowItWorks />
      </RevealSection>
      <RevealSection delay={100}>
        <Features />
      </RevealSection>
      <RevealSection delay={140}>
        <PopularNFTs />
      </RevealSection>
      <RevealSection delay={180}>
        <Testimonials />
      </RevealSection>
      <RevealSection delay={220}>
        <Faq />
      </RevealSection>
      <RevealSection delay={260}>
        <Footer />
      </RevealSection>
    </main>
  )
}

export default ArtMintLanding
