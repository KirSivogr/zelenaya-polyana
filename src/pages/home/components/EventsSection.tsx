import { useRef, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const EVENTS = [
  {
    titleKey: "events.wedding.title",
    descKey: "events.wedding.desc",
    icon: "ri-heart-2-line",
    anchor: "wedding",
    image:
      "https://readdy.ai/api/search-image?query=romantic%20outdoor%20wedding%20ceremony%20in%20a%20green%20forest%20clearing%20decorated%20with%20white%20flowers%20and%20fairy%20lights%20wooden%20arch%20covered%20in%20ivy%20and%20roses%20guests%20seated%20on%20wooden%20chairs%20warm%20golden%20hour%20lighting%20belarusian%20nature%20background%20elegant%20and%20dreamy%20atmosphere%20professional%20photography&width=600&height=400&seq=event1lp&orientation=landscape",
  },
  {
    titleKey: "events.corporate.title",
    descKey: "events.corporate.desc",
    icon: "ri-team-line",
    anchor: "corporate",
    image:
      "https://readdy.ai/api/search-image?query=corporate%20team%20building%20event%20in%20countryside%20nature%20setting%20group%20of%20people%20doing%20outdoor%20activities%20in%20green%20forest%20happy%20team%20bonding%20in%20a%20rural%20estate%20wooden%20tables%20with%20food%20and%20drinks%20summer%20day%20sunlight%20through%20trees%20professional%20photo%20warm%20tones&width=600&height=400&seq=event2lp&orientation=landscape",
  },
  {
    titleKey: "events.birthday.title",
    descKey: "events.birthday.desc",
    icon: "ri-cake-2-line",
    anchor: "birthday",
    image:
      "https://readdy.ai/api/search-image?query=outdoor%20birthday%20party%20celebration%20in%20beautiful%20green%20garden%20estate%20rustic%20wooden%20tables%20decorated%20with%20wildflowers%20and%20candles%20festive%20atmosphere%20countryside%20setting%20summer%20sunny%20day%20cozy%20and%20joyful%20warm%20natural%20tones%20cinematic%20photography%20soft%20bokeh&width=600&height=400&seq=event3lp&orientation=landscape",
  },
  {
    titleKey: "events.prom.title",
    descKey: "events.prom.desc",
    icon: "ri-graduation-cap-line",
    anchor: "prom",
    image:
      "https://readdy.ai/api/search-image?query=elegant%20outdoor%20graduation%20prom%20party%20celebration%20in%20green%20forest%20estate%20young%20people%20in%20formal%20dresses%20and%20suits%20dancing%20near%20wooden%20gazebo%20fairy%20lights%20garlands%20festive%20tables%20summer%20evening%20warm%20golden%20light%20cinematic%20photography&width=600&height=400&seq=event4lp&orientation=landscape",
  },
];

export default function EventsSection() {
  const { t } = useLanguage();
  const navigate = useNavigate();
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
    <section id="events" className="py-24 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <span className="font-sans text-meadow text-xs font-semibold tracking-widest uppercase mb-3 block">
            {t("events.label")}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-forest font-semibold leading-tight">
            {t("events.title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {EVENTS.map(({ titleKey, descKey, icon, image, anchor }, index) => (
            <div
              key={titleKey}
              className={`group rounded-2xl overflow-hidden bg-white border border-cream-dark hover:border-meadow/40 transition-all duration-500 hover:-translate-y-2 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div
                className="relative overflow-hidden"
                style={{ height: "220px" }}
              >
                <img
                  src={image}
                  alt={t(titleKey)}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute top-4 left-4 w-10 h-10 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-full">
                  <i className={`${icon} text-white text-lg`} />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-forest font-semibold text-xl mb-3">
                  {t(titleKey)}
                </h3>
                <p className="font-sans text-bark/70 text-sm leading-relaxed mb-5">
                  {t(descKey)}
                </p>
                <button
                  onClick={() => navigate(`/events#${anchor}`)}
                  className="font-sans text-forest font-semibold text-sm flex items-center gap-1.5 group/btn cursor-pointer whitespace-nowrap hover:text-meadow transition-colors"
                >
                  {t("events.details")}
                  <i className="ri-arrow-right-line group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
