import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "@/pages/home/context/LanguageContext";
import Header from "@/pages/home/components/Header";
import Footer from "@/pages/home/components/Footer";

const EVENTS_DATA = [
  {
    id: "wedding",
    icon: "ri-heart-2-line",
    titleKey: "eventspage.wedding.title",
    taglineKey: "eventspage.wedding.tagline",
    descKeys: [
      "eventspage.wedding.desc1",
      "eventspage.wedding.desc2",
      "eventspage.wedding.desc3",
    ],
    capKey: "eventspage.wedding.cap",
    durKey: "eventspage.wedding.dur",
    seasonKey: "eventspage.season.all",
    includesKeys: [
      "eventspage.wedding.i1",
      "eventspage.wedding.i2",
      "eventspage.wedding.i3",
      "eventspage.wedding.i4",
      "eventspage.wedding.i5",
      "eventspage.wedding.i6",
    ],
    image:
      "https://readdy.ai/api/search-image?query=romantic%20outdoor%20wedding%20ceremony%20in%20a%20green%20forest%20clearing%20decorated%20with%20white%20flowers%20and%20fairy%20lights%20wooden%20arch%20covered%20in%20ivy%20and%20roses%20guests%20seated%20on%20wooden%20chairs%20warm%20golden%20hour%20lighting%20belarusian%20nature%20background%20elegant%20and%20dreamy%20atmosphere%20professional%20photography&width=1200&height=600&seq=events-wedding-hero&orientation=landscape",
    accent: "from-rose-900/70 via-rose-800/50 to-transparent",
    badge: "bg-rose-50 text-rose-700 border-rose-200",
    iconBg: "bg-rose-100 text-rose-600",
  },
  {
    id: "corporate",
    icon: "ri-team-line",
    titleKey: "eventspage.corporate.title",
    taglineKey: "eventspage.corporate.tagline",
    descKeys: [
      "eventspage.corporate.desc1",
      "eventspage.corporate.desc2",
      "eventspage.corporate.desc3",
    ],
    capKey: "eventspage.corporate.cap",
    durKey: "eventspage.corporate.dur",
    seasonKey: "eventspage.season.all",
    includesKeys: [
      "eventspage.corporate.i1",
      "eventspage.corporate.i2",
      "eventspage.corporate.i3",
      "eventspage.corporate.i4",
      "eventspage.corporate.i5",
      "eventspage.corporate.i6",
    ],
    image:
      "https://readdy.ai/api/search-image?query=corporate%20team%20building%20event%20in%20countryside%20nature%20setting%20group%20of%20people%20doing%20outdoor%20activities%20in%20green%20forest%20happy%20team%20bonding%20in%20a%20rural%20estate%20wooden%20tables%20with%20food%20and%20drinks%20summer%20day%20sunlight%20through%20trees%20professional%20photo%20warm%20tones&width=1200&height=600&seq=events-corp-hero&orientation=landscape",
    accent: "from-emerald-900/70 via-emerald-800/50 to-transparent",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    iconBg: "bg-emerald-100 text-emerald-600",
  },
  {
    id: "birthday",
    icon: "ri-cake-2-line",
    titleKey: "eventspage.birthday.title",
    taglineKey: "eventspage.birthday.tagline",
    descKeys: [
      "eventspage.birthday.desc1",
      "eventspage.birthday.desc2",
      "eventspage.birthday.desc3",
    ],
    capKey: "eventspage.birthday.cap",
    durKey: "eventspage.birthday.dur",
    seasonKey: "eventspage.season.all",
    includesKeys: [
      "eventspage.birthday.i1",
      "eventspage.birthday.i2",
      "eventspage.birthday.i3",
      "eventspage.birthday.i4",
      "eventspage.birthday.i5",
      "eventspage.birthday.i6",
    ],
    image:
      "https://readdy.ai/api/search-image?query=outdoor%20birthday%20party%20celebration%20in%20beautiful%20green%20garden%20estate%20rustic%20wooden%20tables%20decorated%20with%20wildflowers%20and%20candles%20festive%20atmosphere%20countryside%20setting%20summer%20sunny%20day%20cozy%20and%20joyful%20warm%20natural%20tones%20cinematic%20photography%20soft%20bokeh&width=1200&height=600&seq=events-bday-hero&orientation=landscape",
    accent: "from-amber-900/70 via-amber-800/50 to-transparent",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
    iconBg: "bg-amber-100 text-amber-600",
  },
  {
    id: "prom",
    icon: "ri-graduation-cap-line",
    titleKey: "eventspage.prom.title",
    taglineKey: "eventspage.prom.tagline",
    descKeys: [
      "eventspage.prom.desc1",
      "eventspage.prom.desc2",
      "eventspage.prom.desc3",
    ],
    capKey: "eventspage.prom.cap",
    durKey: "eventspage.prom.dur",
    seasonKey: "eventspage.season.summer",
    includesKeys: [
      "eventspage.prom.i1",
      "eventspage.prom.i2",
      "eventspage.prom.i3",
      "eventspage.prom.i4",
      "eventspage.prom.i5",
      "eventspage.prom.i6",
    ],
    image:
      "https://readdy.ai/api/search-image?query=elegant%20outdoor%20graduation%20prom%20party%20in%20green%20forest%20estate%20young%20people%20in%20formal%20dresses%20suits%20dancing%20near%20wooden%20terrace%20with%20fairy%20lights%20garlands%20colorful%20decorations%20festive%20long%20tables%20summer%20evening%20warm%20golden%20light%20bokeh%20cinematic%20professional%20photography&width=1200&height=600&seq=events-prom-hero&orientation=landscape",
    accent: "from-violet-900/70 via-violet-800/50 to-transparent",
    badge: "bg-violet-50 text-violet-700 border-violet-200",
    iconBg: "bg-violet-100 text-violet-600",
  },
];

export default function EventsPage() {
  const { t } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const hash = location.hash.replace("#", "");
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          const offset = 100;
          const top = el.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }, 150);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero */}
      <section className="relative pt-36 pb-10 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://readdy.ai/api/search-image?query=beautiful%20green%20pine%20forest%20clearing%20in%20Belarus%20sunlight%20rays%20through%20tall%20trees%20lush%20green%20meadow%20wildflowers%20peaceful%20nature%20landscape%20warm%20golden%20morning%20light%20cinematic%20wide%20shot%20professional%20photography&width=1400&height=600&seq=events-page-hero-v2&orientation=landscape"
            alt="Мероприятия"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-white/80" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 text-center z-10">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-white/80 hover:text-white text-sm font-sans mb-6 transition-colors cursor-pointer whitespace-nowrap"
          >
            <i className="ri-arrow-left-line" />
            {t("eventspage.back")}
          </Link>
          <span className="block font-sans text-meadow-light text-xs font-semibold tracking-widest uppercase mb-3">
            {t("eventspage.label")}
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-white font-semibold leading-tight mb-4">
            {t("eventspage.title")}
          </h1>
          <p className="font-sans text-white/80 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            {t("eventspage.subtitle")}
          </p>

          {/* Quick nav anchors */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
            {EVENTS_DATA.map((ev) => (
              <a
                key={ev.id}
                href={`#${ev.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById(ev.id);
                  if (el) {
                    const top =
                      el.getBoundingClientRect().top + window.scrollY - 100;
                    window.scrollTo({ top, behavior: "smooth" });
                  }
                }}
                className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/30 text-white text-sm font-sans font-medium px-4 py-2 rounded-full hover:bg-white/25 transition-all cursor-pointer whitespace-nowrap"
              >
                <i className={ev.icon} />
                {t(ev.titleKey)}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Event sections */}
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-14 space-y-20">
        {EVENTS_DATA.map((ev, index) => (
          <section key={ev.id} id={ev.id} className="scroll-mt-24">
            <div
              className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-10 items-start`}
            >
              {/* Image */}
              <div className="w-full lg:w-1/2 flex-shrink-0">
                <div
                  className="relative rounded-2xl overflow-hidden"
                  style={{ height: "380px" }}
                >
                  <img
                    src={ev.image}
                    alt={t(ev.titleKey)}
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${ev.accent}`}
                  />
                  <div className="absolute top-5 left-5">
                    <div
                      className={`w-12 h-12 flex items-center justify-center rounded-full ${ev.iconBg} border border-white/30`}
                    >
                      <i className={`${ev.icon} text-xl`} />
                    </div>
                  </div>
                </div>

                {/* Contact card */}
                <div className="mt-6 bg-stone-100 rounded-xl p-5 border border-stone-200">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 flex items-center justify-center flex-shrink-0">
                      <i className="ri-phone-line text-forest text-lg" />
                    </div>
                    <div>
                      <p className="font-sans text-bark/80 text-sm leading-relaxed">
                        Для уточнения информации и заказа мероприятия звоните по
                        телефону
                      </p>
                      <a
                        href="tel:+375297654321"
                        className="font-serif text-forest text-lg font-semibold mt-1 block hover:text-forest/80 transition-colors cursor-pointer"
                      >
                        +375 (29) 765-43-21
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2">
                <span
                  className={`inline-block font-sans text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full border mb-4 ${ev.badge}`}
                >
                  {t(ev.titleKey)}
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-forest font-semibold leading-tight mb-2">
                  {t(ev.taglineKey)}
                </h2>
                <div className="space-y-3 mb-7">
                  {ev.descKeys.map((key) => (
                    <p
                      key={key}
                      className="font-sans text-bark/75 text-sm leading-relaxed"
                    >
                      {t(key)}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <Footer />
    </div>
  );
}
