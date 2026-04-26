import { LanguageProvider } from "./context/LanguageContext";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import BookingSection from "./components/BookingSection";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import EventsSection from "./components/EventsSection";
import GallerySection from "./components/GallerySection";
import ReviewsSection from "./components/ReviewsSection";
import MapSection from "./components/MapSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <LanguageProvider>
      <div className="font-sans">
        <Header />
        <main>
          <HeroSection />
          <BookingSection />
          <AboutSection />
          <ServicesSection />
          <EventsSection />
          <GallerySection />
          {/* <ReviewsSection /> */}
          <MapSection />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
