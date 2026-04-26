import { useRef, useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const SERVICES = [
  {
    titleKey: "services.bath.title",
    descKey: "services.bath.desc",
    icon: "ri-fire-line",
    color: "bg-amber-50",
    iconColor: "text-amber-700",
  },
  {
    titleKey: "services.bonfire.title",
    descKey: "services.bonfire.desc",
    icon: "ri-restaurant-line",
    color: "bg-orange-50",
    iconColor: "text-orange-700",
  },
  {
    titleKey: "services.hiking.title",
    descKey: "services.hiking.desc",
    icon: "ri-walk-line",
    color: "bg-emerald-50",
    iconColor: "text-emerald-700",
  },
  {
    titleKey: "services.children.title",
    descKey: "services.children.desc",
    icon: "ri-emotion-happy-line",
    color: "bg-yellow-50",
    iconColor: "text-yellow-700",
  },
  {
    titleKey: "services.parking.title",
    descKey: "services.parking.desc",
    icon: "ri-car-line",
    color: "bg-slate-50",
    iconColor: "text-slate-700",
  },
  {
    titleKey: "services.wifi.title",
    descKey: "services.wifi.desc",
    icon: "ri-wifi-line",
    color: "bg-indigo-50",
    iconColor: "text-indigo-700",
  },
  {
    titleKey: "services.dogs.title",
    descKey: "services.dogs.desc",
    icon: "ri-footprint-line",
    color: "bg-rose-50",
    iconColor: "text-rose-500",
  },
  {
    titleKey: "services.camping.title",
    descKey: "services.camping.desc",
    icon: "ri-tent-line",
    color: "bg-teal-50",
    iconColor: "text-teal-700",
  },
  {
    titleKey: "services.activity.title",
    descKey: "services.activity.desc",
    icon: "ri-football-line",
    color: "bg-[#eac800]/10",
    iconColor: "text-[#eac800]",
  },
];

export default function ServicesSection() {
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
    <section id="services" className="py-14 bg-cream-light" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <span className="font-sans text-meadow text-xs font-semibold tracking-widest uppercase mb-3 block">
            {t("services.label")}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-forest font-semibold leading-tight">
            {t("services.title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map(
            ({ titleKey, descKey, icon, color, iconColor }, index) => (
              <div
                key={titleKey}
                className={`group bg-white rounded-xl p-6 border border-cream-dark hover:border-meadow/50 transition-all duration-500 hover:-translate-y-1 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <div
                  className={`w-12 h-12 flex items-center justify-center ${color} rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <i className={`${icon} ${iconColor} text-xl`} />
                </div>
                <h3 className="font-serif text-forest font-semibold text-lg mb-2">
                  {t(titleKey)}
                </h3>
                <p className="font-sans text-bark/70 text-sm leading-relaxed">
                  {t(descKey)}
                </p>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
