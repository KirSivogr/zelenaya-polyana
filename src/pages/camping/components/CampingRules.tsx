import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../home/context/LanguageContext";

const RULES = [
  {
    titleKey: "campingpage.rules.r1.title",
    descKey: "campingpage.rules.r1.desc",
    icon: "ri-moon-line",
    color: "bg-indigo-50",
    iconColor: "text-indigo-600",
  },
  {
    titleKey: "campingpage.rules.r2.title",
    descKey: "campingpage.rules.r2.desc",
    icon: "ri-fire-line",
    color: "bg-orange-50",
    iconColor: "text-orange-600",
  },
  {
    titleKey: "campingpage.rules.r3.title",
    descKey: "campingpage.rules.r3.desc",
    icon: "ri-delete-bin-line",
    color: "bg-teal-50",
    iconColor: "text-teal-600",
  },
  {
    titleKey: "campingpage.rules.r4.title",
    descKey: "campingpage.rules.r4.desc",
    icon: "ri-footprint-line",
    color: "bg-rose-50",
    iconColor: "text-rose-500",
  },
  {
    titleKey: "campingpage.rules.r5.title",
    descKey: "campingpage.rules.r5.desc",
    icon: "ri-goblet-line",
    color: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    titleKey: "campingpage.rules.r6.title",
    descKey: "campingpage.rules.r6.desc",
    icon: "ri-leaf-line",
    color: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
];

const BOOKING_URL = "https://forms.readdy.ai/xhyKaqFzFfNMrVJoFY9o";

export default function CampingRules() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Rules section */}
      <section className="py-24 bg-white" ref={sectionRef}>
        <div className="max-w-7xl mx-auto px-6">
          <div
            className={`text-center mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          >
            <span className="font-sans text-[#eac800] text-xs font-semibold tracking-widest uppercase mb-3 block">
              {t("campingpage.rules.label")}
            </span>
            <h2 className="font-serif text-4xl text-forest font-semibold mb-3">
              {t("campingpage.rules.title")}
            </h2>
            <p className="font-sans text-bark/70 text-base max-w-xl mx-auto leading-relaxed">
              {t("campingpage.rules.desc")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {RULES.map(({ titleKey, descKey, icon, color, iconColor }, idx) => (
              <div
                key={titleKey}
                className={`flex gap-4 p-6 rounded-2xl border border-stone-100 bg-stone-50/40 hover:-translate-y-0.5 transition-all duration-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${idx * 70}ms` }}
              >
                <div
                  className={`w-11 h-11 flex items-center justify-center ${color} rounded-xl shrink-0`}
                >
                  <i className={`${icon} ${iconColor} text-lg`} />
                </div>
                <div>
                  <h3 className="font-serif text-forest font-semibold text-base mb-1.5 leading-tight">
                    {t(titleKey)}
                  </h3>
                  <p className="font-sans text-bark/65 text-sm leading-relaxed">
                    {t(descKey)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-0">
        <div className="relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://readdy.ai/api/search-image?query=night%20forest%20camping%20scene%20warm%20campfire%20glowing%20between%20tall%20pine%20trees%20starry%20sky%20stars%20above%20magical%20atmosphere%20fairy%20lights%20tents%20cozy%20nature%20retreat%20belarusian%20forest%20summer%20night%20peaceful%20serene%20beautiful%20wide%20panoramic%20cinematic&width=1440&height=500&seq=campingcta1lp&orientation=landscape"
              alt="Кемпинг"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-forest-dark/80" />
          </div>
          <div className="relative z-10 py-20 px-6 text-center max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="inline-flex items-center gap-1.5 bg-[#eac800]/20 border border-[#eac800]/40 text-[#eac800] font-sans text-sm font-semibold px-4 py-1.5 rounded-full">
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-cup-line text-[#eac800] text-sm" />
                </div>
                {t("campingpage.includes")}
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-white/80 font-sans text-sm px-4 py-1.5 rounded-full">
                {t("campingpage.price_from")}
              </span>
            </div>
            <h2 className="font-serif text-4xl text-white font-semibold mb-4">
              {t("campingpage.cta.title")}
            </h2>
            <p className="font-sans text-cream/75 text-base mb-8 leading-relaxed">
              {t("campingpage.cta.text")}
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <a
                href={BOOKING_URL}
                className="inline-flex items-center gap-2 bg-[#eac800] hover:bg-[#d4b400] text-[#3a3000] font-sans font-semibold text-sm px-8 py-3.5 rounded-full transition-all duration-200 hover:scale-105 cursor-pointer whitespace-nowrap"
              >
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-tent-line text-[#3a3000] text-sm" />
                </div>
                {t("campingpage.cta.btn")}
              </a>
              <a
                href="tel:+375441234567"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-sans font-semibold text-sm px-8 py-3.5 rounded-full transition-all duration-200 hover:scale-105 cursor-pointer whitespace-nowrap"
              >
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-phone-line text-white text-sm" />
                </div>
                {t("campingpage.cta.btn2")}
              </a>
            </div>
            <div className="mt-8">
              <Link
                to="/accommodation"
                className="inline-flex items-center gap-2 text-cream/50 hover:text-cream/80 font-sans text-sm transition-colors cursor-pointer"
              >
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-arrow-left-line text-sm" />
                </div>
                {t("campingpage.back")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
