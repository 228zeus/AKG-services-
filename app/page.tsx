import Hero from "@/components/hero"
import CarCarousel from "@/components/car-carousel"
import LogisticsCarousel from "@/components/logistics-carousel"
import InsuranceSection from "@/components/insurance-section"
import AboutUs from "@/components/about-us"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <CarCarousel />
      <LogisticsCarousel />
      <InsuranceSection />
      <AboutUs />
      <ContactSection />
      <Footer />
    </main>
  )
}
