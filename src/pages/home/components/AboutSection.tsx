import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function AboutSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    {
      value: t("about.capacity"),
      label: t("about.capacity_label"),
      icon: "ri-group-line",
    },
    {
      value: t("about.accommodation"),
      label: t("about.accommodation_label"),
      icon: "ri-home-4-line",
    },
    {
      value: t("about.nature"),
      label: t("about.nature_label"),
      icon: "ri-leaf-line",
    },
  ];

  const accommodations = [
    { icon: "ri-hotel-bed-line", text: t("about.rooms") },
    { icon: "ri-home-smile-line", text: t("about.house1") },
    { icon: "ri-building-2-line", text: t("about.house2") },
    { icon: "ri-tent-line", text: t("about.camping") },
  ];

  return (
    <section id="about" className="mt-16 mb-16 py-2 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <div
            className={`relative transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ height: "480px" }}
            >
              <img
                src="/corpus.png"
                alt="Загородный комплекс Лесная поляна"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-linear-to-t from-forest/30 to-transparent" />
            </div>
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ height: "480px", marginTop: "10px" }}
            >
              <img
                src="/flowers.png"
                alt="Загородный комплекс Лесная поляна"
                className="w-full h-full object-cover"
                style={{ objectPosition: "bottom right" }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-forest/30 to-transparent" />
            </div>
            {/* Accent card */}
            <div className="absolute -bottom-6 -right-6 bg-cream rounded-xl px-6 py-4 border border-cream-dark">
              <p className="font-serif text-forest font-semibold text-lg">
                «Лесная поляна»
              </p>
              <p className="font-sans text-bark/70 text-xs mt-0.5">
                Могилевская область, Осиповичи
              </p>
            </div>
          </div>

          {/* Right: Text */}
          <div
            className={`transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <span className="font-sans text-meadow text-xs font-semibold tracking-widest uppercase mb-3 block">
              {t("about.label")}
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-forest font-semibold leading-tight mb-6">
              {t("about.title")}
            </h2>
            <p className="font-sans text-bark/80 text-base leading-relaxed mb-4">
              {t("about.text1")}
            </p>
            <p className="font-sans text-bark/80 text-base leading-relaxed mb-8">
              {t("about.text2")}
            </p>

            {/* Accommodations */}
            <div className="space-y-3 mb-8">
              {accommodations.map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-8 h-8 flex items-center justify-center bg-indigo-50 rounded-lg">
                    <i className={`${icon} text-indigo-700 text-sm`} />
                  </div>
                  <span className="font-sans text-bark/80 text-sm">{text}</span>
                </div>
              ))}
              {/* Dog Friendly badge */}
              <div className="flex items-center gap-3 pt-1">
                <div className="w-8 h-8 flex items-center justify-center bg-indigo-50 rounded-lg">
                  <i className="ri-footprint-line text-indigo-700 text-sm" />
                </div>
                <span className="inline-flex items-center gap-2 font-sans text-bark/80 text-sm">
                  {t("about.dogfriendly")}
                </span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              {stats.map(({ value, label, icon }) => (
                <div
                  key={label}
                  className="bg-cream-light rounded-xl px-4 py-4 text-center"
                >
                  <div className="w-8 h-8 flex items-center justify-center bg-forest/10 rounded-lg mx-auto mb-2">
                    <i className={`${icon} text-forest text-base`} />
                  </div>
                  <p className="font-serif text-forest font-bold text-xl">
                    {value}
                  </p>
                  <p className="font-sans text-bark/60 text-xs mt-0.5">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            <Link
              to="/accommodation"
              className="inline-flex items-center gap-2 bg-forest hover:bg-forest-dark text-white font-sans font-semibold text-sm px-6 py-3 rounded-xl transition-all duration-200 hover:scale-[1.02] cursor-pointer whitespace-nowrap"
            >
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-home-4-line text-white text-sm" />
              </div>
              {t("nav.accommodation")}
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-arrow-right-line text-white text-sm" />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
