import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-forest-dark text-cream">
      {/* CTA Banner */}
      <div
        className="relative py-20 overflow-hidden"
        style={{
          backgroundImage:
            "url(https://readdy.ai/api/search-image?query=peaceful%20green%20belarusian%20forest%20meadow%20at%20sunset%20golden%20light%20rays%20between%20pine%20trees%20soft%20mist%20wildflowers%20in%20foreground%20dreamy%20atmosphere%20wide%20panoramic%20view%20cinematic%20photography%20rich%20warm%20colors%20beautiful%20nature%20landscape&width=1920&height=600&seq=footer1lp&orientation=landscape)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-forest-dark/80" />
        <div className="relative z-10 text-center">
          <h2 className="font-serif text-3xl md:text-5xl text-white font-semibold mb-4">
            Готовы к отдыху в природе?
          </h2>
          <p className="font-sans text-cream/70 text-lg mb-8">
            Бронируйте сейчас и наслаждайтесь природой
          </p>
          <button
            onClick={() => scrollTo("booking")}
            className="bg-meadow hover:bg-meadow-dark text-forest-dark font-sans font-semibold px-10 py-4 rounded-full transition-all duration-300 hover:scale-105 cursor-pointer whitespace-nowrap"
          >
            {t("booking.btn")}
          </button>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="logo.svg"
                alt="Лесная поляна"
                className="w-12 h-12 object-contain brightness-150"
              />
              <div>
                <p className="font-serif text-cream font-semibold text-xl leading-tight">
                  Пейнт-маркет
                </p>
              </div>
            </div>
            <p className="font-sans text-cream/60 text-sm italic mb-5">
              {t("footer.slogan")}
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/lesnayapolyana_?igsh=MXI1d2lzNWE3NDk1eA=="
                target="_blank"
                rel="nofollow noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-white/10 hover:bg-meadow/50 rounded-full transition-colors cursor-pointer"
              >
                <i className="ri-instagram-line text-cream text-base" />
              </a>
              <a
                href="https://t.me"
                target="_blank"
                rel="nofollow noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-white/10 hover:bg-meadow/50 rounded-full transition-colors cursor-pointer"
              >
                <i className="ri-telegram-line text-cream text-base" />
              </a>
              <a
                href="https://threads.net"
                target="_blank"
                rel="nofollow noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-white/10 hover:bg-meadow/50 rounded-full transition-colors cursor-pointer"
              >
                <i className="ri-at-line text-cream text-base" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-sans text-cream font-semibold text-sm tracking-wider uppercase mb-5">
              {t("footer.nav_title")}
            </h4>
            <nav className="space-y-2.5">
              {[
                { key: "nav.services", id: "services" },
                { key: "nav.about", id: "about" },
                { key: "nav.events", id: "events" },
                { key: "nav.gallery", id: "gallery" },
                { key: "map.label", id: "map" },
              ].map(({ key, id }) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className="block font-sans text-cream/60 hover:text-meadow-light text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t(key)}
                </button>
              ))}
            </nav>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="font-sans text-cream font-semibold text-sm tracking-wider uppercase mb-5">
              {t("footer.contacts_title")}
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 flex items-center justify-center mt-0.5">
                  <i className="ri-map-pin-line text-meadow-light text-sm" />
                </div>
                <div>
                  <p className="font-sans text-cream/40 text-xs uppercase tracking-wider">
                    {t("footer.address_label")}
                  </p>
                  <p className="font-sans text-cream/80 text-sm mt-0.5">
                    {t("footer.address")}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-phone-line text-meadow-light text-sm" />
                </div>
                <a
                  href={`tel:${t("footer.phone").replace(/\s/g, "")}`}
                  className="font-sans text-cream/80 text-sm hover:text-meadow-light transition-colors cursor-pointer"
                >
                  {t("footer.phone")}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-mail-line text-meadow-light text-sm" />
                </div>
                <a
                  href={`mailto:${t("footer.email")}`}
                  className="font-sans text-cream/80 text-sm hover:text-meadow-light transition-colors cursor-pointer"
                >
                  {t("footer.email")}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="font-sans text-cream/40 text-xs">
            © {new Date().getFullYear()} Лесная поляна. {t("footer.rights")}
          </p>
          <p className="font-sans text-cream/30 text-xs">
            Загородный комплекс · Могилевская область, Осиповичи
          </p>
        </div>
      </div>
    </footer>
  );
}
