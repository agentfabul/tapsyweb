import { AnnouncementBar } from './components/AnnouncementBar'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { DesignsGallery } from './components/DesignsGallery'
import { WebsiteServices } from './components/WebsiteServices'
import { WhyTapsy } from './components/WhyTapsy'
import { SeenOnInstagram } from './components/SeenOnInstagram'
import { Pricing } from './components/Pricing'
import { BusinessShowcase } from './components/BusinessShowcase'
import { FAQ } from './components/FAQ'
import { Testimonials } from './components/Testimonials'
import { OrderSection } from './components/OrderSection'
import { Footer } from './components/Footer'
import { FloatingOrder } from './components/FloatingOrder'
import { OrderProvider } from './lib/order'

export default function App() {
  return (
    <OrderProvider>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-white px-4 py-2 font-bold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <Navbar />
      <main id="main">
        <Hero />
        <HowItWorks />
        <DesignsGallery />
        <WebsiteServices />
        <WhyTapsy />
        <SeenOnInstagram />
        <Pricing />
        <BusinessShowcase />
        <FAQ />
        <Testimonials />
        <OrderSection />
      </main>
      <Footer />
      <FloatingOrder />
    </OrderProvider>
  )
}
