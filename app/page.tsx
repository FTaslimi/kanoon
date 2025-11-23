import { Hero } from "@/components/hero"
import { EventsSection } from "@/components/events-section"
import { NewsSection } from "@/components/news-section"
import { SponsorsSection } from "@/components/sponsors-section"
import { VolunteerForm } from "@/components/volunteer-form"
import { NewsletterSignup } from "@/components/newsletter-signup"

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <EventsSection />
      <NewsSection />
      <SponsorsSection />
      <VolunteerForm />
      <NewsletterSignup />
    </div>
  )
}
