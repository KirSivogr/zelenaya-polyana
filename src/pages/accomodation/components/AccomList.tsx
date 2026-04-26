import { useState } from "react";
import { useLanguage } from "../../home/context/LanguageContext";
import AccomCard from "./AccomCard";
import PromoBlock from "./PromoBlock";

const BOOKING_URL = "https://forms.readdy.ai/xhyKaqFzFfNMrVJoFY9o";

const accommodations = [
  // --- Корпус №1 ---
  {
    id: "r1",
    category: "hotel" as const,
    titleKey: "accom.r1.title",
    typeKey: "accom.r1.type",
    descKey: "accom.r1.desc",
    guestsKey: "accom.r1.guests",
    areaKey: "accom.r1.area",
    priceKey: "accom.r1.price",
    priceDetail: { weekday: "55", weekend: "65" },
    priceUnit: "person" as const,
    amenityKeys: [
      "accom.r1.a1",
      "accom.r1.a2",
      "accom.r1.a3",
      "accom.r1.a4",
      "accom.r1.a5",
      "accom.r1.a6",
    ],
    image: "nomer2.png",
    images: ["nomer2.png", "tualet.png"],
    bookingUrl: BOOKING_URL,
  },
  // --- Корпус №2 ---
  {
    id: "r2",
    category: "hotel" as const,
    titleKey: "accom.r2.title",
    typeKey: "accom.r2.type",
    descKey: "accom.r2.desc",
    guestsKey: "accom.r2.guests",
    areaKey: "accom.r2.area",
    priceKey: "accom.r2.price",
    priceDetail: { weekday: "68", weekend: "78" },
    priceUnit: "person" as const,
    amenityKeys: [
      "accom.r2.a1",
      "accom.r2.a2",
      "accom.r2.a3",
      "accom.r2.a4",
      "accom.r2.a5",
      "accom.r2.a6",
    ],
    image: "standrtpl1.png",
    images: [
      "standrtpl1.png",
      "standrtpl2.jpg",
      "standrtpl3.png",
      "standrtpl4.jpg",
      "standrtpl5.png",
      "tualet.png",
    ],
    extraNote: "accom.r2.solo_note",
    bookingUrl: BOOKING_URL,
  },
  // --- Домики ---
  {
    id: "h1",
    category: "house" as const,
    titleKey: "accom.h1.title",
    typeKey: "accom.h1.type",
    descKey: "accom.h1.desc",
    guestsKey: "accom.h1.guests",
    areaKey: "accom.h1.area",
    priceKey: "accom.h1.price",
    priceDetail: { weekday: "290", weekend: "390" },
    priceUnit: "house" as const,
    amenityKeys: [
      "accom.h1.a1",
      "accom.h1.a2",
      "accom.h1.a3",
      "accom.h1.a4",
      "accom.h1.a5",
      "accom.h1.a6",
    ],
    image: "domik.jpg",
    images: ["domik.jpg", "domik1.jpg", "domik2.jpg", "tualet.png"],
    bookingUrl: BOOKING_URL,
  },
  // --- Домик двухэтажный ---
  {
    id: "h1b",
    category: "house" as const,
    titleKey: "accom.h1b.title",
    typeKey: "accom.h1b.type",
    descKey: "accom.h1b.desc",
    guestsKey: "accom.h1b.guests",
    areaKey: "accom.h1b.area",
    priceKey: "accom.h1b.price",
    priceDetail: { weekday: "500", weekend: "500" },
    priceUnit: "house" as const,
    amenityKeys: [
      "accom.h1b.a1",
      "accom.h1b.a2",
      "accom.h1b.a3",
      "accom.h1b.a4",
      "accom.h1b.a5",
      "accom.h1b.a6",
    ],
    image:
      "https://readdy.ai/api/search-image?query=two%20storey%20wooden%20country%20house%20Belarus%20forest%20garden%20birch%20trees%20veranda%20rustic%20cozy%20architecture%20warm%20summer%20light%20green%20surroundings%20countryside%20retreat&width=800&height=560&seq=house2lp&orientation=landscape",
    images: [
      "https://readdy.ai/api/search-image?query=two%20storey%20wooden%20country%20house%20Belarus%20forest%20garden%20birch%20trees%20veranda%20rustic%20cozy%20architecture%20warm%20summer%20light%20green%20surroundings%20countryside%20retreat&width=800&height=560&seq=house2lp&orientation=landscape",
      "https://readdy.ai/api/search-image?query=two%20storey%20house%20interior%20wooden%20walls%20fireplace%20cozy%20living%20room%20warm%20evening%20light%20rustic%20decor%20family%20home%20countryside&width=800&height=560&seq=house2int&orientation=landscape",
      "https://readdy.ai/api/search-image?query=outdoor%20sauna%20banya%20wooden%20house%20countryside%20garden%20green%20trees%20warm%20summer%20day%20Belarusian%20evening%20light%20steam%20natural&width=800&height=560&seq=house2sauna&orientation=landscape",
    ],
    bookingUrl: BOOKING_URL,
  },
  // --- Баня ---
  {
    id: "h2",
    category: "bath" as const,
    titleKey: "accom.h2.title",
    typeKey: "accom.h2.type",
    descKey: "accom.h2.desc",
    guestsKey: "accom.h2.guests",
    areaKey: "accom.h2.area",
    priceKey: "accom.h2.price",
    priceDetail: { weekday: "180", weekend: "180" },
    priceUnit: "session" as const,
    amenityKeys: [
      "accom.h2.a1",
      "accom.h2.a2",
      "accom.h2.a3",
      "accom.h2.a4",
      "accom.h2.a5",
      "accom.h2.a6",
    ],
    image: "/banya.jpg",
    images: ["/banya.jpg", "/banya1.jpg", "/banya2.jpg", "/banya3.jpg"],
    bookingUrl: BOOKING_URL,
  },
  // --- Беседка малая ---
  {
    id: "h3",
    category: "gazebo" as const,
    titleKey: "accom.h3.title",
    typeKey: "accom.h3.type",
    descKey: "accom.h3.desc",
    guestsKey: "accom.h3.guests",
    areaKey: "accom.h3.area",
    priceKey: "accom.h3.price",
    priceDetail: { weekday: "40", weekend: "60" },
    priceUnit: "gazebo" as const,
    amenityKeys: [
      "accom.h3.a1",
      "accom.h3.a3",
      "accom.h3.a4",
      "accom.h3.a5",
      "accom.h3.a6",
    ],
    image: "besedka.png",
    images: ["besedka.png", "besedka2.jpg"],
    bookingUrl: BOOKING_URL,
  },
  // --- Беседка большая ---
  {
    id: "c1",
    category: "gazebo" as const,
    titleKey: "accom.c1.title",
    typeKey: "accom.c1.type",
    descKey: "accom.c1.desc",
    guestsKey: "accom.c1.guests",
    areaKey: "accom.c1.area",
    priceKey: "accom.c1.price",
    priceDetail: { weekday: "150", weekend: "200" },
    priceUnit: "gazebo" as const,
    amenityKeys: [
      "accom.c1.a1",
      "accom.c1.a2",
      "accom.c1.a3",
      "accom.c1.a4",
      "accom.c1.a5",
      "accom.c1.a6",
    ],
    image:
      "https://readdy.ai/api/search-image?query=large%20wooden%20gazebo%20pavilion%20countryside%20event%20space%20big%20table%20many%20chairs%20BBQ%20forest%20clearing%20warm%20light%20festive%20family%20gathering%20Belarus&width=800&height=560&seq=gazebo2&orientation=landscape",
    images: [
      "https://readdy.ai/api/search-image?query=large%20wooden%20gazebo%20pavilion%20countryside%20event%20space%20big%20table%20many%20chairs%20BBQ%20forest%20clearing%20warm%20light%20festive%20family%20gathering%20Belarus&width=800&height=560&seq=gazebo2&orientation=landscape",
      "https://readdy.ai/api/search-image?query=large%20gazebo%20interior%20long%20tables%20countryside%20celebration%20rustic%20wooden%20decorations%20warm%20evening%20lights&width=800&height=560&seq=gazebo2in&orientation=landscape",
    ],
    bookingUrl: BOOKING_URL,
  },
  // --- Кемпинг ---
  {
    id: "camp1",
    category: "camping" as const,
    titleKey: "accom.camp1.title",
    typeKey: "accom.camp1.type",
    descKey: "accom.camp1.desc",
    guestsKey: "accom.camp1.guests",
    areaKey: "accom.camp1.area",
    priceKey: "accom.camp1.price",
    priceDetail: { weekday: "20", weekend: "20" },
    priceUnit: "person" as const,
    amenityKeys: [
      "accom.camp1.a1",
      "accom.camp1.a2",
      "accom.camp1.a3",
      "accom.camp1.a4",
      "accom.camp1.a5",
      "accom.camp1.a6",
    ],
    image:
      "https://readdy.ai/api/search-image?query=camping%20tent%20spot%20green%20forest%20clearing%20nature%20Belarusian%20countryside%20pine%20trees%20morning%20mist%20soft%20light%20peaceful%20serene%20campsite%20with%20grass%20ground&width=800&height=560&seq=camp1ext&orientation=landscape",
    images: [
      "https://readdy.ai/api/search-image?query=camping%20tent%20spot%20green%20forest%20clearing%20nature%20Belarusian%20countryside%20pine%20trees%20morning%20mist%20soft%20light%20peaceful%20serene%20campsite%20with%20grass%20ground&width=800&height=560&seq=camp1ext&orientation=landscape",
      "https://readdy.ai/api/search-image?query=campfire%20evening%20forest%20campsite%20tent%20warm%20glow%20bonfire%20friends%20nature%20Belarus%20countryside%20relaxed%20atmosphere&width=800&height=560&seq=camp1fire&orientation=landscape",
    ],
    bookingUrl: BOOKING_URL,
  },
];

type Filter = "all" | "hotel" | "house" | "bath" | "gazebo" | "camping";

export default function AccomList() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = accommodations.filter(
    (a) => filter === "all" || a.category === filter,
  );

  const filters: { key: Filter; label: string; icon: string }[] = [
    { key: "all", label: t("accom.filter.all"), icon: "ri-apps-line" },
    { key: "hotel", label: t("accom.filter.hotel"), icon: "ri-building-line" },
    {
      key: "house",
      label: t("accom.filter.house"),
      icon: "ri-home-smile-line",
    },
    { key: "bath", label: t("accom.filter.bath"), icon: "ri-drop-line" },
    {
      key: "gazebo",
      label: t("accom.filter.gazebo"),
      icon: "ri-umbrella-line",
    },
    { key: "camping", label: t("accom.filter.camping"), icon: "ri-tent-line" },
  ];

  return (
    <section className="py-16 bg-[#f7f4ef]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Promo Block */}
        <PromoBlock />

        {/* Filter tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex flex-wrap items-center gap-1 bg-white rounded-full p-1.5 border border-stone-100">
            {filters.map(({ key, label, icon }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`inline-flex items-center gap-1.5 font-sans text-sm font-medium px-4 py-2 rounded-full transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  filter === key
                    ? "bg-forest text-white"
                    : "text-stone-500 hover:text-forest"
                }`}
              >
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className={`${icon} text-sm`} />
                </div>
                {label}
                <span
                  className={`text-xs font-sans ${filter === key ? "text-cream/70" : "text-stone-400"}`}
                >
                  (
                  {key === "all"
                    ? accommodations.length
                    : accommodations.filter((a) => a.category === key).length}
                  )
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {filtered.map((accom) => (
            <AccomCard key={accom.id} {...accom} />
          ))}
        </div>

        {/* CTA block */}
        <div className="mt-16 rounded-2xl overflow-hidden relative">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "url(https://readdy.ai/api/search-image?query=peaceful%20green%20Belarusian%20forest%20meadow%20summer%20evening%20warm%20golden%20sunset%20light%20between%20trees%20wildflowers%20soft%20dreamy%20nature%20landscape%20wide%20panoramic%20view%20cinematic%20photography&width=1440&height=400&seq=accomcta1lp&orientation=landscape)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="absolute inset-0 bg-forest-dark/75" />
          <div className="relative z-10 py-14 px-8 text-center">
            <h3 className="font-serif text-3xl text-white font-semibold mb-3">
              {t("accom.cta.title")}
            </h3>
            <p className="font-sans text-cream/75 text-base mb-8 max-w-lg mx-auto">
              {t("accom.cta.text")}
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <a
                href="tel:+375441234567"
                className="inline-flex items-center gap-2 bg-white text-forest font-sans font-semibold text-sm px-7 py-3.5 rounded-full hover:bg-cream transition-all duration-200 hover:scale-105 cursor-pointer whitespace-nowrap"
              >
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-phone-line text-forest text-sm" />
                </div>
                {t("accom.cta.btn")}
              </a>
              <a
                href="https://t.me"
                target="_blank"
                rel="nofollow noreferrer"
                className="inline-flex items-center gap-2 bg-meadow hover:bg-meadow-dark text-white font-sans font-semibold text-sm px-7 py-3.5 rounded-full transition-all duration-200 hover:scale-105 cursor-pointer whitespace-nowrap"
              >
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-telegram-line text-white text-sm" />
                </div>
                {t("accom.cta.btn2")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
