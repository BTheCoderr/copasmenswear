import { AboutSection } from "@/components/about-section";
import { CraftSection } from "@/components/craft-section";
import { EditorialSection } from "@/components/editorial-section";
import { ExperienceSection } from "@/components/experience-section";
import { GallerySection } from "@/components/gallery-section";
import { Hero } from "@/components/hero";
import { OccasionsSection } from "@/components/occasions-section";
import { SiteFooter } from "@/components/site-footer";
import { TestimonialsSection } from "@/components/testimonials-section";
import { VisitShowroomSection } from "@/components/visit-showroom-section";
import { WeddingSuitsSection } from "@/components/wedding-suits-section";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: "Copa Menswear",
  description:
    "Luxury menswear, tailored suits, tuxedos, wedding and prom attire, custom tailoring, and alterations in Providence, Rhode Island.",
  url: "https://copamenswear.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Providence",
    addressRegion: "RI",
    addressCountry: "US",
  },
  areaServed: "Providence, Rhode Island",
  priceRange: "$$$",
} as const;

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main
        id="main"
        className="flex min-h-0 flex-1 flex-col pb-[calc(5.25rem+env(safe-area-inset-bottom,0px))] md:pb-0"
      >
        <Hero />
        <AboutSection />
        <WeddingSuitsSection />
        <OccasionsSection />
        <EditorialSection />
        <ExperienceSection />
        <CraftSection />
        <TestimonialsSection />
        <GallerySection />
        <VisitShowroomSection />
        <SiteFooter />
      </main>
    </>
  );
}
