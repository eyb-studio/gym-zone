import { Announcement } from "@/components/site/announcement"
import { Coaches } from "@/components/site/coaches"
import { Contact } from "@/components/site/contact"
import { Footer } from "@/components/site/footer"
import { Hero } from "@/components/site/hero"
import { Location } from "@/components/site/location"
import { Marquee } from "@/components/site/marquee"
import { Navbar } from "@/components/site/navbar"
import { Pricing } from "@/components/site/pricing"
import { Schedule } from "@/components/site/schedule"
import { Services } from "@/components/site/services"
import { Stats } from "@/components/site/stats"
import { Testimonials } from "@/components/site/testimonials"
import { Tour } from "@/components/site/tour"
import { WhatsappFab } from "@/components/site/whatsapp-fab"
import { Why } from "@/components/site/why"

export default function Page() {
  return (
    <>
      <Announcement />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Services />
        <Why />
        <Coaches />
        <Pricing />
        <Schedule />
        <Tour />
        <Testimonials />
        <Location />
        <Contact />
      </main>
      <Footer />
      <WhatsappFab />
    </>
  )
}
