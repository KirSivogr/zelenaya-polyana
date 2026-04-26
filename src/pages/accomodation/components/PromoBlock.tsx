import { useState } from "react";
import { useLanguage } from "../../home/context/LanguageContext";

const promoItems = [
  {
    icon: "ri-store-2-line",
    labelKey: "accom.promo.gazebo",
    color: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    icon: "ri-home-smile-line",
    labelKey: "accom.promo.house",
    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    icon: "ri-building-line",
    labelKey: "accom.promo.rooms",
    color: "bg-sky-50 text-sky-700 border-sky-200",
  },
  {
    icon: "ri-drop-line",
    labelKey: "accom.promo.bath",
    color: "bg-rose-50 text-rose-700 border-rose-200",
  },
];

export default function PromoBlock() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(true);

  if (!open) return null;

  return (
    <div className="mb-10 relative rounded-2xl overflow-hidden border border-amber-300 bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50 shadow-sm">
      {/* Close button */}
      <button
        onClick={() => setOpen(false)}
        className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-full bg-amber-100 hover:bg-amber-200 text-amber-700 transition-colors cursor-pointer"
        aria-label="Закрыть"
      >
        <i className="ri-close-line text-sm" />
      </button>

      <div className="px-6 py-5">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-amber-400 text-white flex-shrink-0">
            <i className="ri-price-tag-3-fill text-lg" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-200 px-2 py-0.5 rounded-full whitespace-nowrap">
                {t("accom.promo.badge")}
              </span>
            </div>
            <h4 className="font-serif text-xl font-bold text-stone-800 leading-tight mt-0.5">
              {t("accom.promo.title")}
            </h4>
          </div>
        </div>

        <p className="font-sans text-sm text-stone-500 mb-4">
          {t("accom.promo.subtitle")}
        </p>

        {/* Promo items grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {promoItems.map((item) => (
            <div
              key={item.labelKey}
              className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 ${item.color}`}
            >
              <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                <i className={`${item.icon} text-base`} />
              </div>
              <span className="font-sans text-sm font-semibold leading-snug">
                {t(item.labelKey)}
              </span>
            </div>
          ))}
        </div>

        {/* Book CTA */}
        <div className="mt-4 flex items-center gap-3 flex-wrap">
          <a
            href="https://forms.readdy.ai/xhyKaqFzFfNMrVJoFY9o"
            className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-white font-sans font-semibold text-sm px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105 cursor-pointer whitespace-nowrap"
          >
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-calendar-check-line text-sm" />
            </div>
            Забронировать на понедельник
          </a>
        </div>
      </div>
    </div>
  );
}
