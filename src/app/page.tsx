import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MarqueeStrip from "@/components/MarqueeStrip";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTABand from "@/components/CTABand";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const marqueeItems = [
  "Wedding Catering",
  "African Cuisine",
  "Caribbean Flavours",
  "Afro-Fusion Menus",
  "Corporate Events",
  "London & South East",
  "Est. 2016",
  "5-Star Rated",
  "Chef Derin",
  "Unforgettable Celebrations",
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeStrip items={marqueeItems} />
        <AboutSection />
        <MarqueeStrip
          items={[
            "Buffet Service",
            "Family Style Bowl",
            "Plated Service",
            "Canapés",
            "Bowl Food",
            "IOSH Certified",
            "£10M Insured",
            "500+ Events",
          ]}
        />
        <ServicesSection />
        <GallerySection />
        <TestimonialsSection />
        <CTABand />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
