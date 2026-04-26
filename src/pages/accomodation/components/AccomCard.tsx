import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../home/context/LanguageContext";
import PhotoLightbox from "./PhotoLightbox";

interface PriceDetail {
  weekday: string;
  weekend: string;
}

interface AccomCardProps {
  titleKey: string;
  typeKey: string;
  descKey: string;
  guestsKey: string;
  areaKey: string;
  priceKey: string;
  priceDetail?: PriceDetail;
  priceUnit?: "person" | "house" | "session" | "gazebo";
  amenityKeys: string[];
  image: string;
  images?: string[];
  badge?: string;
  badgeKey?: string;
  category: "hotel" | "house" | "camping" | "bath" | "gazebo";
  bookingUrl: string;
  includesBreakfast?: boolean;
  detailsUrl?: string;
  extraNote?: string;
}

const amenityIcons: Record<string, string> = {
  bed: "ri-hotel-bed-line",
  bath: "ri-drop-line",
  wifi: "ri-wifi-line",
  tv: "ri-tv-2-line",
  heat: "ri-fire-line",
  breakfast: "ri-cup-line",
  kitchen: "ri-restaurant-line",
  fireplace: "ri-fire-line",
  terrace: "ri-home-gear-line",
  bbq: "ri-fire-fill",
  parking: "ri-parking-box-line",
  children: "ri-riding-line",
  sauna: "ri-drop-line",
  banquet: "ri-goblet-line",
  fridge: "ri-fridge-line",
  bedroom: "ri-door-line",
  bathroom: "ri-water-flash-line",
};

function getAmenityIcon(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes("кров") || lower.includes("bed")) return amenityIcons.bed;
  if (
    lower.includes("ванн") ||
    lower.includes("душ") ||
    lower.includes("bath") ||
    lower.includes("shower")
  )
    return amenityIcons.bath;
  if (
    lower.includes("wi-fi") ||
    lower.includes("wifi") ||
    lower.includes("интернет") ||
    lower.includes("internet")
  )
    return amenityIcons.wifi;
  if (lower.includes("tv") || lower.includes("телев")) return amenityIcons.tv;
  if (lower.includes("завтрак") || lower.includes("breakfast"))
    return amenityIcons.breakfast;
  if (lower.includes("кухн") || lower.includes("kitchen"))
    return amenityIcons.kitchen;
  if (lower.includes("камин") || lower.includes("fireplace"))
    return amenityIcons.fireplace;
  if (
    lower.includes("терр") ||
    lower.includes("terrace") ||
    lower.includes("верандa") ||
    lower.includes("veranda")
  )
    return amenityIcons.terrace;
  if (
    lower.includes("мангал") ||
    lower.includes("bbq") ||
    lower.includes("барбек")
  )
    return amenityIcons.bbq;
  if (lower.includes("парков") || lower.includes("parking"))
    return amenityIcons.parking;
  if (lower.includes("детск") || lower.includes("children"))
    return amenityIcons.children;
  if (
    lower.includes("сауна") ||
    lower.includes("баня") ||
    lower.includes("sauna")
  )
    return amenityIcons.sauna;
  if (lower.includes("банкет") || lower.includes("banquet"))
    return amenityIcons.banquet;
  if (lower.includes("холод") || lower.includes("fridge"))
    return amenityIcons.fridge;
  if (
    lower.includes("спальн") ||
    lower.includes("bedroom") ||
    lower.includes("комнат")
  )
    return amenityIcons.bedroom;
  if (lower.includes("ванная") || lower.includes("bathroom"))
    return amenityIcons.bathroom;
  return "ri-checkbox-circle-line";
}

function getPriceUnitLabel(
  unit: string | undefined,
  t: (key: string) => string,
): string {
  if (unit === "person") return t("accom.price.per_person");
  if (unit === "house") return t("accom.price.per_house");
  if (unit === "session") return t("accom.price.per_session");
  if (unit === "gazebo") return t("accom.price.per_gazebo");
  return t("accom.per_night");
}

export default function AccomCard({
  titleKey,
  typeKey,
  descKey,
  guestsKey,
  areaKey,
  priceKey,
  priceDetail,
  priceUnit,
  amenityKeys,
  image,
  images,
  badgeKey,
  category,
  bookingUrl,
  includesBreakfast,
  detailsUrl,
  extraNote,
}: AccomCardProps) {
  const { t } = useLanguage();
  const allImages = images && images.length > 0 ? images : [image];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const goPrev = (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    setImgLoaded(false);
    setCurrentIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  const goNext = (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    setImgLoaded(false);
    setCurrentIndex((prev) => (prev + 1) % allImages.length);
  };

  const goTo = (idx: number) => {
    setImgLoaded(false);
    setCurrentIndex(idx);
  };

  const openLightbox = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setLightboxOpen(true);
  };

  return (
    <>
      <article className="bg-white rounded-2xl overflow-hidden border border-stone-100 hover:-translate-y-1 transition-transform duration-300 flex flex-col">
        {/* Image */}
        <div
          className="relative overflow-hidden flex-shrink-0 group"
          style={{ height: "340px" }}
        >
          {!imgLoaded && (
            <div className="absolute inset-0 bg-stone-100 animate-pulse" />
          )}
          <img
            key={allImages[currentIndex]}
            src={allImages[currentIndex]}
            alt={t(titleKey)}
            onLoad={() => setImgLoaded(true)}
            onClick={openLightbox}
            className={`w-full h-full object-cover transition-opacity duration-300 cursor-zoom-in block ${imgLoaded ? "opacity-100" : "opacity-0"}`}
          />

          {/* Zoom hint */}
          <div
            className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-black/40 hover:bg-black/60 rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100 cursor-zoom-in"
            onClick={openLightbox}
          >
            <i className="ri-zoom-in-line text-white text-sm" />
          </div>

          {/* Nav arrows */}
          {allImages.length > 1 && (
            <>
              <button
                onClick={goPrev}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-white/80 hover:bg-white rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100 cursor-pointer"
              >
                <i className="ri-arrow-left-s-line text-forest text-lg" />
              </button>
              <button
                onClick={goNext}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-white/80 hover:bg-white rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100 cursor-pointer"
              >
                <i className="ri-arrow-right-s-line text-forest text-lg" />
              </button>

              {/* Dots */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
                {allImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setImgLoaded(false);
                      setCurrentIndex(idx);
                    }}
                    className={`rounded-full transition-all duration-200 cursor-pointer ${
                      idx === currentIndex
                        ? "bg-white w-3 h-1.5"
                        : "bg-white/50 w-1.5 h-1.5"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <h3 className="font-serif text-xl text-forest-dark font-semibold mb-2 leading-tight">
            {t(titleKey)}
          </h3>

          {/* Stats row */}
          {"accom.camp1.guests" !== guestsKey ? (
            <div className="flex items-center gap-4 mb-3 py-3 border-y border-stone-100">
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-group-line text-meadow text-sm" />
                </div>
                <span className="font-sans text-sm text-stone-600">
                  {t(guestsKey)} {t("accom.guests")}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4 mb-3 py-5"></div>
          )}

          <p className="font-sans text-stone-500 text-sm leading-relaxed mb-4 flex-1">
            {t(descKey)}
          </p>

          {/* Amenities */}
          <div className="grid grid-cols-2 gap-y-2 gap-x-3 mb-5">
            {amenityKeys.map((key) => {
              const text = t(key);
              return (
                <div key={key} className="flex items-center gap-2">
                  <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                    <i
                      className={`${getAmenityIcon(text)} text-meadow text-sm`}
                    />
                  </div>
                  <span className="font-sans text-xs text-stone-500 truncate">
                    {text}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Price block */}
          {priceDetail && (category === "hotel" || category === "house") ? (
            <div className="mb-4 rounded-xl bg-[#f7f4ef] p-3">
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="flex flex-col gap-0.5">
                  <span className="font-sans text-[10px] text-stone-400 uppercase tracking-wide whitespace-nowrap">
                    {t("accom.price.weekday")}
                  </span>
                  <span className="font-serif text-base font-bold text-forest-dark">
                    {priceDetail.weekday} {t("accom.currency")}
                  </span>
                  <span className="font-sans text-[10px] text-stone-400">
                    {getPriceUnitLabel(priceUnit, t)}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 border-l border-stone-200">
                  <span className="font-sans text-[10px] text-stone-400 uppercase tracking-wide whitespace-nowrap">
                    {t("accom.price.weekend")}
                  </span>
                  <span className="font-serif text-base font-bold text-forest-dark">
                    {priceDetail.weekend} {t("accom.currency")}
                  </span>
                  <span className="font-sans text-[10px] text-stone-400">
                    {getPriceUnitLabel(priceUnit, t)}
                  </span>
                </div>
              </div>
              {extraNote && (
                <div className="mt-2 pt-2 border-t border-stone-200">
                  <p className="font-sans text-[10px] text-stone-500 leading-relaxed">
                    {t(extraNote)}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="mb-4 flex items-baseline gap-1.5"></div>
          )}

          {/* Book button */}
          {detailsUrl ? (
            <div className="flex gap-2">
              <Link
                to={detailsUrl}
                className="flex-1 border border-forest text-forest hover:bg-forest hover:text-white font-sans font-semibold text-sm py-3 rounded-xl text-center transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                {t("accom.details")}
              </Link>
              <a
                href={bookingUrl}
                className="flex-1 bg-forest hover:bg-forest-dark text-white font-sans font-semibold text-sm py-3 rounded-xl text-center transition-all duration-200 hover:scale-[1.02] cursor-pointer whitespace-nowrap"
              >
                {t("accom.book")}
              </a>
            </div>
          ) : (
            <a
              href={bookingUrl}
              className="block w-full bg-forest hover:bg-forest-dark text-white font-sans font-semibold text-sm py-3 rounded-xl text-center transition-all duration-200 hover:scale-[1.02] cursor-pointer whitespace-nowrap"
            >
              {t("accom.book")}
            </a>
          )}
        </div>
      </article>

      {/* Lightbox */}
      {lightboxOpen && (
        <PhotoLightbox
          images={allImages}
          currentIndex={currentIndex}
          title={t(titleKey)}
          onClose={() => setLightboxOpen(false)}
          onPrev={() =>
            setCurrentIndex(
              (p) => (p - 1 + allImages.length) % allImages.length,
            )
          }
          onNext={() => setCurrentIndex((p) => (p + 1) % allImages.length)}
          onGoTo={goTo}
        />
      )}
    </>
  );
}
