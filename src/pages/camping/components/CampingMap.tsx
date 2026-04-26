import { useRef, useEffect, useState } from "react";
import { useLanguage } from "../../home/context/LanguageContext";

const TENT_SPOTS = [1, 2, 3, 4, 5, 6];
const GLAMPING_SPOTS = [1, 2];

export default function CampingMap() {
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
    <section className="py-24 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`text-center mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <span className="font-sans text-[#eac800] text-xs font-semibold tracking-widest uppercase mb-3 block">
            {t("campingpage.map.label")}
          </span>
          <h2 className="font-serif text-4xl text-forest font-semibold mb-3">
            {t("campingpage.map.title")}
          </h2>
          <p className="font-sans text-bark/70 text-base max-w-xl mx-auto leading-relaxed">
            {t("campingpage.map.desc")}
          </p>
        </div>

        <div
          className={`transition-all duration-700 delay-150 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Map container */}
          <div
            className="relative rounded-2xl overflow-hidden border border-stone-100"
            style={{ minHeight: "520px" }}
          >
            {/* Nature background */}
            <div className="absolute inset-0">
              <img
                src="https://readdy.ai/api/search-image?query=aerial%20top%20down%20view%20green%20pine%20forest%20clearing%20natural%20grass%20path%20simple%20flat%20map%20style%20overhead%20drone%20shot%20belarusian%20forest%20summer%20bright%20green%20trees%20meadow%20soft%20light%20minimalist%20clean%20look&width=1200&height=700&seq=campingmap1lp&orientation=landscape"
                alt="Схема кемпинга"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-forest-dark/55" />
            </div>

            {/* Map content grid */}
            <div
              className="relative z-10 p-8 h-full"
              style={{ minHeight: "520px" }}
            >
              <div
                className="grid grid-cols-12 grid-rows-6 gap-3 h-full"
                style={{ minHeight: "456px" }}
              >
                {/* Forest top label */}
                <div className="col-span-12 row-span-1 flex items-center justify-center gap-2">
                  <i className="ri-tree-line text-green-300 text-lg" />
                  <span className="font-sans text-xs text-white/60 tracking-widest uppercase">
                    {t("campingpage.map.forest")}
                  </span>
                  <i className="ri-tree-line text-green-300 text-lg" />
                </div>

                {/* Left: Facilities column */}
                <div className="col-span-2 row-span-4 flex flex-col gap-3">
                  {/* Shower */}
                  <div className="flex-1 rounded-xl border-2 border-sky-400/60 bg-sky-500/20 backdrop-blur-sm flex flex-col items-center justify-center gap-1.5 p-2">
                    <div className="w-8 h-8 flex items-center justify-center bg-sky-400/30 rounded-lg">
                      <i className="ri-drop-line text-sky-300 text-base" />
                    </div>
                    <span className="font-sans text-xs text-sky-200 text-center leading-tight font-medium">
                      {t("campingpage.map.shower")}
                    </span>
                  </div>
                  {/* Parking */}
                  <div className="flex-1 rounded-xl border-2 border-slate-400/60 bg-slate-500/20 backdrop-blur-sm flex flex-col items-center justify-center gap-1.5 p-2">
                    <div className="w-8 h-8 flex items-center justify-center bg-slate-400/30 rounded-lg">
                      <i className="ri-car-line text-slate-300 text-base" />
                    </div>
                    <span className="font-sans text-xs text-slate-300 text-center leading-tight font-medium">
                      {t("campingpage.map.parking")}
                    </span>
                  </div>
                </div>

                {/* Center: Tent spots 1–3 */}
                <div className="col-span-5 row-span-2 grid grid-cols-3 gap-2">
                  {TENT_SPOTS.slice(0, 3).map((n) => (
                    <div
                      key={n}
                      className="rounded-xl border-2 border-[#eac800]/60 bg-[#eac800]/15 backdrop-blur-sm flex flex-col items-center justify-center gap-1 py-2"
                    >
                      <div className="w-7 h-7 flex items-center justify-center bg-[#eac800]/30 rounded-full">
                        <i className="ri-tent-line text-[#eac800] text-sm" />
                      </div>
                      <span className="font-sans text-xs text-[#eac800] font-bold">
                        {t("campingpage.map.spot")} {n}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Center: Tent spots 4–6 */}
                <div
                  className="col-span-5 row-span-2 grid grid-cols-3 gap-2"
                  style={{ marginTop: 0 }}
                >
                  {TENT_SPOTS.slice(3).map((n) => (
                    <div
                      key={n}
                      className="rounded-xl border-2 border-[#eac800]/60 bg-[#eac800]/15 backdrop-blur-sm flex flex-col items-center justify-center gap-1 py-2"
                    >
                      <div className="w-7 h-7 flex items-center justify-center bg-[#eac800]/30 rounded-full">
                        <i className="ri-tent-line text-[#eac800] text-sm" />
                      </div>
                      <span className="font-sans text-xs text-[#eac800] font-bold">
                        {t("campingpage.map.spot")} {n}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Right: Glamping spots */}
                <div className="col-span-5 row-span-2 grid grid-cols-2 gap-2 col-start-8">
                  {GLAMPING_SPOTS.map((n) => (
                    <div
                      key={n}
                      className="rounded-xl border-2 border-emerald-400/60 bg-emerald-500/20 backdrop-blur-sm flex flex-col items-center justify-center gap-1.5 p-2"
                    >
                      <div className="w-8 h-8 flex items-center justify-center bg-emerald-400/30 rounded-lg">
                        <i className="ri-home-4-line text-emerald-300 text-base" />
                      </div>
                      <span className="font-sans text-xs text-emerald-300 text-center font-semibold leading-tight">
                        {t("campingpage.map.glamping")} {n}
                      </span>
                    </div>
                  ))}
                  {/* Fire zone */}
                  <div className="col-span-2 rounded-xl border-2 border-orange-400/60 bg-orange-500/20 backdrop-blur-sm flex flex-col items-center justify-center gap-1.5 p-2">
                    <div className="w-8 h-8 flex items-center justify-center bg-orange-400/30 rounded-lg">
                      <i className="ri-fire-line text-orange-300 text-base" />
                    </div>
                    <span className="font-sans text-xs text-orange-300 font-semibold text-center">
                      {t("campingpage.map.fire")}
                    </span>
                  </div>
                </div>

                {/* Bottom: Entry row */}
                <div className="col-span-12 row-span-1 flex items-center justify-between gap-4">
                  <div className="flex-1 h-px bg-white/20" />
                  <div className="flex items-center gap-3">
                    {/* Estate */}
                    <div className="rounded-xl border border-cream/30 bg-forest/40 backdrop-blur-sm px-4 py-2 flex items-center gap-2">
                      <div className="w-4 h-4 flex items-center justify-center">
                        <i className="ri-building-line text-cream/70 text-sm" />
                      </div>
                      <span className="font-sans text-xs text-cream/70 font-medium">
                        {t("campingpage.map.estate")}
                      </span>
                    </div>
                    {/* Entry arrow */}
                    <div className="flex items-center gap-1.5">
                      <div className="w-4 h-4 flex items-center justify-center">
                        <i className="ri-arrow-up-line text-white/50 text-sm" />
                      </div>
                      <span className="font-sans text-xs text-white/50 uppercase tracking-widest">
                        {t("campingpage.map.entry")}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1 h-px bg-white/20" />
                </div>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="mt-6 flex flex-wrap items-center gap-4 justify-center">
            <span className="font-sans text-xs text-bark/50 uppercase tracking-widest mr-2">
              {t("campingpage.map.legend")}:
            </span>
            {[
              {
                color: "bg-[#eac800]/30 border-[#eac800]/60",
                icon: "ri-tent-line",
                iconColor: "text-[#7a6a00]",
                label: t("campingpage.map.spot"),
              },
              {
                color: "bg-emerald-100 border-emerald-300",
                icon: "ri-home-4-line",
                iconColor: "text-emerald-700",
                label: t("campingpage.map.glamping"),
              },
              {
                color: "bg-orange-100 border-orange-300",
                icon: "ri-fire-line",
                iconColor: "text-orange-600",
                label: t("campingpage.map.fire"),
              },
              {
                color: "bg-sky-100 border-sky-300",
                icon: "ri-drop-line",
                iconColor: "text-sky-600",
                label: t("campingpage.map.shower"),
              },
              {
                color: "bg-slate-100 border-slate-300",
                icon: "ri-car-line",
                iconColor: "text-slate-600",
                label: t("campingpage.map.parking"),
              },
            ].map(({ color, icon, iconColor, label }) => (
              <div
                key={label}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border ${color}`}
              >
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className={`${icon} ${iconColor} text-sm`} />
                </div>
                <span className="font-sans text-xs text-bark/70 font-medium">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
