import Navbar from "../components/Navbar";
import HeroCarousel from "../components/HeroCarousel";
import InnovationSection from "../components/InnovationSection";
import ServicesSection from "../components/ServicesSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <div className="flex-grow-1">
        <Navbar />
        <HeroCarousel />
        <InnovationSection />
        <ServicesSection />
        <ContactSection />
      </div>
      <Footer />
    </div>
  );
}
