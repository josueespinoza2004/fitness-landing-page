import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Clothing } from "@/components/clothing"
import { VideoShowcase } from "@/components/video-showcase"
import { Testimonials } from "@/components/testimonials"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Clothing />
      <VideoShowcase />
      <About />
      <Contact />
      <Testimonials />
      <Footer />
    </main>
  )
}
