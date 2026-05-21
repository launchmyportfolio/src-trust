import { AboutSection } from "@/components/site/about-section";
import { ActivitiesSection } from "@/components/site/activities-section";
import { ContactSection } from "@/components/site/contact-section";
import { DonationSection } from "@/components/site/donation-section";
import { EventsSection } from "@/components/site/events-section";
import { GallerySection } from "@/components/site/gallery-section";
import { HeroSection } from "@/components/site/hero-section";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { StatsSection } from "@/components/site/stats-section";
import { TestimonialsSection } from "@/components/site/testimonials-section";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <SiteHeader />
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <ActivitiesSection />
      <EventsSection />
      <GallerySection />
      <DonationSection />
      <TestimonialsSection />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
