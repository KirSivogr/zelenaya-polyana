import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    if (!isHome) return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const navItems = [
    { key: "nav.services", id: "services" },
    { key: "nav.about", id: "about" },
    { key: "nav.events", id: "events" },
    { key: "nav.gallery", id: "gallery" },
  ];

  const handleMapClick = () => {
    if (isHome) {
      const el = document.getElementById("map");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // ... existing code ...
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-white/95 backdrop-blur-sm shadow-sm" : "bg-transparent"}`}
    >
      {/* Contact bar */}
      <div
        className={`transition-all duration-500 ${scrolled ? "bg-forest/90 py-1.5" : "bg-forest/70 py-1.5"}`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 flex items-center justify-center">
              <i className="ri-phone-line text-cream text-sm" />
            </div>
            <span className="text-cream/80 text-xs font-sans">
              {t("header.contact_label")}:
            </span>
            <a
              href={`tel:${t("header.phone").replace(/\s/g, "")}`}
              className="text-cream text-xs font-sans font-semibold tracking-wide hover:text-cream/80 transition-colors whitespace-nowrap cursor-pointer"
            >
              {t("header.phone")}
            </a>
          </div>
          <div className="flex items-center gap-3">
            {/* Map link */}
            {isHome ? (
              <button
                onClick={handleMapClick}
                className={`flex items-center gap-1.5 text-cream/80 font-sans hover:text-cream text-xs transition-colors duration-300 cursor-pointer whitespace-nowrap hover:text-meadow`}
              >
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-map-pin-2-line text-sm" />
                </div>
                {t("map.title")}
              </button>
            ) : (
              <Link
                to="/#map"
                className={`flex items-center gap-1.5 text-cream/80 font-sans hover:text-cream text-xs transition-colors duration-300 cursor-pointer whitespace-nowrap hover:text-meadow`}
              >
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-map-pin-2-line text-sm" />
                </div>
                {t("map.title")}
              </Link>
            )}
            <Link
              to="/rules"
              className="inline-flex items-center gap-1.5 text-cream/80 hover:text-cream text-xs font-sans transition-colors cursor-pointer whitespace-nowrap"
            >
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-file-list-3-line text-xs" />
              </div>
              {t("nav.rules")}
            </Link>
            <a
              href="https://www.instagram.com/lesnayapolyana_?igsh=MXI1d2lzNWE3NDk1eA=="
              target="_blank"
              rel="nofollow noreferrer"
              className="w-6 h-6 flex items-center justify-center cursor-pointer"
            >
              <i className="ri-instagram-line text-cream text-base hover:text-meadow-light transition-colors" />
            </a>
            {/* <a
              href="https://t.me"
              target="_blank"
              rel="nofollow noreferrer"
              className="w-6 h-6 flex items-center justify-center cursor-pointer"
            >
              <i className="ri-telegram-line text-cream text-base hover:text-meadow-light transition-colors" />
            </a>
            <a
              href="https://threads.net"
              target="_blank"
              rel="nofollow noreferrer"
              className="w-6 h-6 flex items-center justify-center cursor-pointer"
            >
              <i className="ri-at-line text-cream text-base hover:text-meadow-light transition-colors" />
            </a> */}
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between py-3">
        {/* Logo + Name */}
        <Link to="/" className="flex items-center gap-3 cursor-pointer">
          <img
            src="/logo1.svg"
            alt="Лесная поляна логотип"
            className="w-12 h-12 object-contain"
          />
          <div>
            <p
              className={`font-serif font-semibold text-xl leading-tight transition-colors duration-500 ${scrolled ? "text-forest" : "text-white"}`}
            >
              Лесная поляна
            </p>
            <p
              className={`text-xs font-sans transition-colors duration-500 ${scrolled ? "text-bark/70" : "text-cream/80"}`}
            >
              Могилевская область, Осиповичи
            </p>
          </div>
        </Link>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map(({ key, id }) =>
            isHome ? (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`font-sans text-sm font-medium transition-colors duration-300 cursor-pointer whitespace-nowrap hover:text-meadow ${scrolled ? "text-forest/80" : "text-white/90"}`}
              >
                {t(key)}
              </button>
            ) : (
              <Link
                key={id}
                to={`/#${id}`}
                className={`font-sans text-sm font-medium transition-colors duration-300 cursor-pointer whitespace-nowrap hover:text-meadow ${scrolled ? "text-forest/80" : "text-white/90"}`}
              >
                {t(key)}
              </Link>
            ),
          )}

          {/* Accommodation link */}
          <Link
            to="/accommodation"
            className={`font-sans text-sm font-semibold transition-colors duration-300 cursor-pointer whitespace-nowrap px-3 py-1.5 rounded-lg ${
              location.pathname === "/accommodation"
                ? "bg-meadow/20 text-meadow"
                : scrolled
                  ? "text-forest hover:bg-meadow/10 hover:text-meadow"
                  : "text-white/90 hover:bg-white/15"
            }`}
          >
            {t("nav.accommodation")}
          </Link>
        </nav>

        {/* Language switcher */}
        <div
          className={`flex items-center gap-1 rounded-full px-1 py-1 ${scrolled ? "bg-cream/80" : "bg-white/15"}`}
        >
          <button
            onClick={() => setLang("ru")}
            className={`text-xs font-sans font-semibold px-3 py-1 rounded-full transition-all cursor-pointer whitespace-nowrap ${lang === "ru" ? "bg-forest text-white" : scrolled ? "text-forest/70 hover:text-forest" : "text-white/70 hover:text-white"}`}
          >
            RU
          </button>
          <button
            onClick={() => setLang("en")}
            className={`text-xs font-sans font-semibold px-3 py-1 rounded-full transition-all cursor-pointer whitespace-nowrap ${lang === "en" ? "bg-forest text-white" : scrolled ? "text-forest/70 hover:text-forest" : "text-white/70 hover:text-white"}`}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
}
