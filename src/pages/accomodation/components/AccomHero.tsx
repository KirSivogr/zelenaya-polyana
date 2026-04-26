import { useLanguage } from "../../home/context/LanguageContext";

export default function AccomHero() {
  const { t } = useLanguage();

  return (
    <section className="relative h-[50vh] min-h-[400px] flex items-end pb-16 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=beautiful%20belarusian%20countryside%20wooden%20houses%20surrounded%20by%20lush%20green%20pine%20birch%20forest%20morning%20light%20golden%20rays%20mist%20over%20meadow%20cozy%20rural%20estate%20warm%20natural%20atmosphere%20wide%20angle%20cinematic%20photography%20rich%20earthy%20tones&width=1920&height=800&seq=accomhero1lp&orientation=landscape"
          alt="Размещение в Лесной поляне"
          className="w-full h-full object-cover object-top overflow-hidden"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        <nav className="flex items-center gap-2 text-cream/60 text-sm font-sans mb-4">
          <a
            href="/"
            className="hover:text-cream transition-colors cursor-pointer"
          >
            {t("hero.tagline") ? "Лесная поляна" : "Лесная поляна"}
          </a>
          <div className="w-4 h-4 flex items-center justify-center">
            <i className="ri-arrow-right-s-line text-cream/40 text-base" />
          </div>
          <span className="text-cream/90">{t("nav.accommodation")}</span>
        </nav>

        <span className="inline-block font-sans text-xs font-semibold tracking-[0.2em] uppercase text-meadow-light mb-3">
          {t("accom.label")}
        </span>
        <h1 className="font-serif text-4xl md:text-5xl text-white font-semibold leading-tight max-w-2xl">
          {t("accom.title")}
        </h1>
        <p className="font-sans text-cream/75 text-base mt-4 max-w-xl leading-relaxed">
          {t("accom.subtitle")}
        </p>
      </div>
    </section>
  );
}
