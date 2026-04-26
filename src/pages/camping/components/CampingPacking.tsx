import { useRef, useEffect, useState } from "react";
import { useLanguage } from "../../home/context/LanguageContext";

interface PackItem {
  key: string;
  icon: string;
}
interface PackCategory {
  titleKey: string;
  icon: string;
  color: string;
  iconColor: string;
  borderColor: string;
  items: PackItem[];
}

const CATEGORIES: PackCategory[] = [
  {
    titleKey: "campingpage.pack.cat1",
    icon: "ri-moon-line",
    color: "bg-indigo-50",
    iconColor: "text-indigo-600",
    borderColor: "border-indigo-100",
    items: [
      { key: "campingpage.pack.s1", icon: "ri-hotel-bed-line" },
      { key: "campingpage.pack.s2", icon: "ri-layout-bottom-line" },
      { key: "campingpage.pack.s3", icon: "ri-cloud-line" },
      { key: "campingpage.pack.s4", icon: "ri-contrast-drop-line" },
    ],
  },
  {
    titleKey: "campingpage.pack.cat2",
    icon: "ri-t-shirt-line",
    color: "bg-teal-50",
    iconColor: "text-teal-600",
    borderColor: "border-teal-100",
    items: [
      { key: "campingpage.pack.c1", icon: "ri-umbrella-line" },
      { key: "campingpage.pack.c2", icon: "ri-windy-line" },
      { key: "campingpage.pack.c3", icon: "ri-footprint-line" },
      { key: "campingpage.pack.c4", icon: "ri-suitcase-line" },
    ],
  },
  {
    titleKey: "campingpage.pack.cat3",
    icon: "ri-drop-line",
    color: "bg-sky-50",
    iconColor: "text-sky-600",
    borderColor: "border-sky-100",
    items: [
      { key: "campingpage.pack.h1", icon: "ri-hand-sanitizer-line" },
      { key: "campingpage.pack.h2", icon: "ri-bubble-chart-line" },
      { key: "campingpage.pack.h3", icon: "ri-service-line" },
      { key: "campingpage.pack.h4", icon: "ri-file-paper-line" },
    ],
  },
  {
    titleKey: "campingpage.pack.cat4",
    icon: "ri-flashlight-line",
    color: "bg-amber-50",
    iconColor: "text-amber-600",
    borderColor: "border-amber-100",
    items: [
      { key: "campingpage.pack.g1", icon: "ri-flashlight-line" },
      { key: "campingpage.pack.g2", icon: "ri-bug-line" },
      { key: "campingpage.pack.g3", icon: "ri-sun-line" },
      { key: "campingpage.pack.g4", icon: "ri-first-aid-kit-line" },
    ],
  },
  {
    titleKey: "campingpage.pack.cat5",
    icon: "ri-passport-line",
    color: "bg-rose-50",
    iconColor: "text-rose-600",
    borderColor: "border-rose-100",
    items: [
      { key: "campingpage.pack.d1", icon: "ri-id-card-line" },
      { key: "campingpage.pack.d2", icon: "ri-file-list-3-line" },
    ],
  },
];

export default function CampingPacking() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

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

  const toggleCheck = (key: string) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const totalItems = CATEGORIES.reduce((sum, c) => sum + c.items.length, 0);
  const checkedCount = Object.values(checked).filter(Boolean).length;

  return (
    <section className="py-24 bg-[#fefef2]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <span className="font-sans text-[#eac800] text-xs font-semibold tracking-widest uppercase mb-3 block">
            {t("campingpage.pack.label")}
          </span>
          <h2 className="font-serif text-4xl text-forest font-semibold mb-3">
            {t("campingpage.pack.title")}
          </h2>
          <p className="font-sans text-bark/70 text-base max-w-xl mx-auto leading-relaxed">
            {t("campingpage.pack.desc")}
          </p>

          {/* Progress bar */}
          {checkedCount > 0 && (
            <div className="mt-6 max-w-sm mx-auto">
              <div className="flex justify-between items-center mb-1.5">
                <span className="font-sans text-xs text-bark/60">Собрано</span>
                <span className="font-sans text-xs font-semibold text-forest">
                  {checkedCount} / {totalItems}
                </span>
              </div>
              <div className="h-2 bg-stone-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#eac800] rounded-full transition-all duration-500"
                  style={{ width: `${(checkedCount / totalItems) * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {CATEGORIES.map(
            (
              { titleKey, icon, color, iconColor, borderColor, items },
              catIdx,
            ) => (
              <div
                key={titleKey}
                className={`bg-white rounded-2xl border ${borderColor} overflow-hidden transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${catIdx * 80}ms` }}
              >
                {/* Category header */}
                <div className={`${color} px-5 py-4 flex items-center gap-3`}>
                  <div className="w-9 h-9 flex items-center justify-center bg-white rounded-xl">
                    <i className={`${icon} ${iconColor} text-base`} />
                  </div>
                  <h3 className="font-serif text-forest font-semibold text-base">
                    {t(titleKey)}
                  </h3>
                </div>

                {/* Items */}
                <ul className="px-4 py-3 space-y-1">
                  {items.map(({ key, icon: itemIcon }) => {
                    const isChecked = checked[key] ?? false;
                    return (
                      <li key={key}>
                        <button
                          onClick={() => toggleCheck(key)}
                          className="w-full flex items-center gap-3 py-2 px-1 rounded-lg hover:bg-stone-50 transition-colors duration-150 cursor-pointer text-left"
                        >
                          <div className="w-5 h-5 flex items-center justify-center shrink-0">
                            {isChecked ? (
                              <i className="ri-checkbox-circle-fill text-[#eac800] text-base" />
                            ) : (
                              <i
                                className={`${itemIcon} text-stone-400 text-sm`}
                              />
                            )}
                          </div>
                          <span
                            className={`font-sans text-sm leading-snug transition-all ${isChecked ? "line-through text-stone-400" : "text-stone-600"}`}
                          >
                            {t(key)}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
