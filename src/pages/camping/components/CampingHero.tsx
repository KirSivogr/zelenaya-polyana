import { Link } from "react-router-dom";
import { useLanguage } from "../../home/context/LanguageContext";

export default function CampingHero() {
  const { t } = useLanguage();

  return (
    <section className="relative h-[55vh] min-h-[420px] flex items-end pb-16 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=magical%20glamping%20campsite%20in%20pine%20forest%20at%20golden%20hour%20warm%20fairy%20lights%20strung%20between%20tall%20trees%20canvas%20tents%20cozy%20setup%20wooden%20deck%20chairs%20campfire%20glow%20misty%20forest%20clearing%20belarusian%20nature%20enchanting%20dreamy%20atmosphere%20wide%20cinematic%20view%20lush%20greenery&width=1920&height=900&seq=campinghero1lp&orientation=landscape"
          alt="Кемпинг Лесная поляна"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-linear-to-t from-forest-dark/85 via-forest-dark/40 to-forest-dark/10" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        <nav className="flex items-center gap-2 text-cream/60 text-sm font-sans mb-4">
          <Link
            to="/"
            className="hover:text-cream transition-colors cursor-pointer"
          >
            Лесная поляна
          </Link>
          <div className="w-4 h-4 flex items-center justify-center">
            <i className="ri-arrow-right-s-line text-cream/40 text-base" />
          </div>
          <Link
            to="/accommodation"
            className="hover:text-cream transition-colors cursor-pointer"
          >
            {t("nav.accommodation")}
          </Link>
          <div className="w-4 h-4 flex items-center justify-center">
            <i className="ri-arrow-right-s-line text-cream/40 text-base" />
          </div>
          <span className="text-cream/90">{t("campingpage.breadcrumb")}</span>
        </nav>

        <div className="flex items-end justify-between gap-8">
          <div>
            <span className="inline-block font-sans text-xs font-semibold tracking-[0.2em] uppercase text-[#eac800] mb-3">
              {t("campingpage.label")}
            </span>
            <h1 className="font-serif text-4xl md:text-5xl text-white font-semibold leading-tight max-w-2xl">
              {t("campingpage.title")}
            </h1>
            <p className="font-sans text-cream/75 text-base mt-4 max-w-xl leading-relaxed">
              {t("campingpage.subtitle")}
            </p>
          </div>

          {/* Quick info cards */}
          <div className="hidden lg:flex flex-col gap-2 shrink-0">
            {[
              { icon: "ri-time-line", text: t("campingpage.checkin") },
              { icon: "ri-time-line", text: t("campingpage.checkout") },
              { icon: "ri-tent-line", text: t("campingpage.capacity") },
              { icon: "ri-home-4-line", text: t("campingpage.glamping_count") },
            ].map(({ icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-2.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-2.5"
              >
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className={`${icon} text-[#eac800] text-sm`} />
                </div>
                <span className="font-sans text-sm text-white whitespace-nowrap">
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
