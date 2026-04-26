import { LanguageProvider } from "../home/context/LanguageContext";
import Header from "../home/components/Header";
import Footer from "../home/components/Footer";
import CampingHero from "./components/CampingHero";
import CampingMap from "./components/CampingMap";
import CampingPacking from "./components/CampingPacking";
import CampingRules from "./components/CampingRules";

export default function CampingPage() {
  return (
    <LanguageProvider>
      <div className="font-sans">
        <Header />
        <main>
          <CampingHero />
          <CampingMap />
          <CampingPacking />
          <CampingRules />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
