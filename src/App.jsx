import SmoothScroll from './components/SmoothScroll'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ScalingFoundation from './components/ScalingFoundation'
import LogoTicker from './components/LogoTicker'
import StuckSection from './components/StuckSection'
import StrategySellsHero from './components/StrategySellsHero'
import Services from './components/Services'
import TestimonialQuote from './components/TestimonialQuote'
import PodcastSection from './components/PodcastSection'
import FrameworkSection from './components/FrameworkSection'
import ContentVideosSection from './components/ContentVideosSection'
import ContactSection from './components/LeadMagnet'
import Footer from './components/Footer'

function App() {
  return (
    <SmoothScroll>
      <div className="overflow-x-hidden">
        <Navbar />
        <main>
          <Hero />
          <LogoTicker />
          <ScalingFoundation />
          <StuckSection />
          <StrategySellsHero />
          <Services />
          <TestimonialQuote />
          <PodcastSection />
          <FrameworkSection />
          <ContentVideosSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  )
}

export default App
