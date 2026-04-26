import { LanguageProvider } from "../home/context/LanguageContext";
import Header from "../home/components/Header";
import Footer from "../home/components/Footer";
import AccomHero from "./components/AccomHero";
import AccomList from "./components/AccomList";

export default function AccommodationPage() {
  return (
    <LanguageProvider>
      <div className="font-sans">
        <Header />
        <main>
          <AccomHero />
          <AccomList />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
