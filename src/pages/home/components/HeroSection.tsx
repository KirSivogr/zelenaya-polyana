import { useLanguage } from "../context/LanguageContext";

export default function HeroSection() {
  const { t } = useLanguage();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden"
      style={{
        backgroundImage:
          "url(https://readdy.ai/api/search-image?query=lush%20vibrant%20green%20belarusian%20forest%20clearing%20golden%20morning%20sunlight%20rays%20through%20tall%20pine%20and%20birch%20trees%20misty%20soft%20atmosphere%20wildflowers%20in%20the%20foreground%20serene%20peaceful%20countryside%20landscape%20wide%20panoramic%20view%20highly%20detailed%20cinematic%20photography%20rich%20colors%20natural%20beauty&width=1920&height=1080&seq=hero1lp&orientation=landscape)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/55" />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/30 to-black/60" />

      {/* Content */}
      <div className="relative z-10 w-full flex flex-col items-center text-center px-6 mt-24">
        <span className="inline-block font-sans text-meadow-light text-sm font-semibold tracking-widest uppercase mb-4 animate-fade-in">
          Загородный комплекс · Могилевская область
        </span>
        <h2 className="font-serif text-5xl md:text-7xl font-bold text-white leading-tight mb-4 drop-shadow-lg">
          {t("hero.tagline")}
        </h2>
        <p className="font-sans text-white/80 text-lg md:text-xl max-w-xl mb-10">
          {t("hero.subtitle")}
        </p>
        <button
          onClick={() => scrollTo("booking")}
          className="bg-forest hover:bg-forest-light text-white font-sans font-semibold px-10 py-4 rounded-full text-base transition-all duration-300 hover:scale-105 cursor-pointer whitespace-nowrap shadow-lg"
        >
          {t("hero.cta")}
        </button>
      </div>

      {/* Overlay nav */}
      <div className="absolute bottom-16 left-0 right-0 z-10 flex justify-center gap-2 md:gap-8 px-4">
        {[
          { key: "nav.services", id: "services" },
          { key: "nav.about", id: "about" },
          { key: "nav.events", id: "events" },
        ].map(({ key, id }) => (
          <button
            key={id}
            onClick={() => scrollTo(id)}
            className="group flex flex-col items-center gap-1.5 cursor-pointer"
          >
            <span className="font-sans text-white/90 font-medium text-sm md:text-base tracking-wide group-hover:text-meadow-light transition-colors whitespace-nowrap">
              {t(key)}
            </span>
            <span className="w-0 group-hover:w-full h-px bg-meadow-light transition-all duration-300" />
          </button>
        ))}
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 animate-bounce">
        <div className="w-5 h-8 flex items-center justify-center rounded-full border-2 border-white/40">
          <div className="w-1 h-2 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}
