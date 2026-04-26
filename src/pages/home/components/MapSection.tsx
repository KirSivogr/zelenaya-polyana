import { useLanguage } from "../context/LanguageContext";

const contactItems = [
  {
    icon: "ri-map-pin-2-line",
    labelKey: "map.address_label",
    valueKey: "map.address",
    href: "https://maps.google.com/?q=53.40865,28.53325",
    external: true,
  },
  {
    icon: "ri-phone-line",
    labelKey: "map.phone_label",
    valueKey: "map.phone",
    href: "tel:+375441234567",
    external: false,
  },
  {
    icon: "ri-mail-line",
    labelKey: "map.email_label",
    valueKey: "map.email",
    href: "mailto:lespolyana@mail.com",
    external: false,
  },
  {
    icon: "ri-time-line",
    labelKey: "map.hours_label",
    valueKey: "map.hours",
    href: null,
    external: false,
  },
];

const routeItems = [
  { icon: "ri-car-line", key: "map.route_car" },
  { icon: "ri-train-line", key: "map.route_train" },
];

export default function MapSection() {
  const { t } = useLanguage();

  return (
    <section id="map" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block font-sans text-xs font-semibold tracking-[0.2em] uppercase text-meadow mb-3">
            {t("map.label")}
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-forest-dark font-semibold">
            {t("map.title")}
          </h2>
          <p className="font-sans text-stone-500 text-base mt-3 max-w-xl mx-auto">
            {t("map.subtitle")}
          </p>
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 rounded-2xl overflow-hidden border border-stone-100">
          {/* Left panel — contacts */}
          <div className="lg:col-span-2 bg-[#fefef2] p-8 flex flex-col justify-between gap-8">
            <div>
              <h3 className="font-serif text-xl text-forest-dark font-semibold mb-6">
                {t("map.contacts_title")}
              </h3>

              <div className="space-y-5">
                {contactItems.map(
                  ({ icon, labelKey, valueKey, href, external }) => (
                    <div key={labelKey} className="flex items-start gap-4">
                      <div className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shrink-0 mt-0.5">
                        <i className={`${icon} text-meadow text-lg`} />
                      </div>
                      <div>
                        <p className="font-sans text-xs text-stone-400 uppercase tracking-wider mb-1">
                          {t(labelKey)}
                        </p>
                        {href ? (
                          <a
                            href={href}
                            target={external ? "_blank" : undefined}
                            rel={external ? "nofollow noreferrer" : undefined}
                            className="font-sans text-sm text-forest-dark font-medium hover:text-meadow transition-colors cursor-pointer leading-snug"
                          >
                            {t(valueKey)}
                          </a>
                        ) : (
                          <p className="font-sans text-sm text-forest-dark font-medium leading-snug">
                            {t(valueKey)}
                          </p>
                        )}
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* How to get there */}
            <div>
              <h4 className="font-sans text-xs text-stone-400 uppercase tracking-wider mb-4">
                {t("map.route_title")}
              </h4>
              <div className="space-y-3">
                {routeItems.map(({ icon, key }) => (
                  <div key={key} className="flex items-start gap-3">
                    <div className="w-8 h-8 flex items-center justify-center bg-meadow/15 rounded-lg shrink-0 mt-0.5">
                      <i className={`${icon} text-meadow text-sm`} />
                    </div>
                    <p className="font-sans text-sm text-stone-600 leading-snug">
                      {t(key)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Open in maps button */}
              <a
                href="https://maps.google.com/?q=53.40865,28.53325"
                target="_blank"
                rel="nofollow noreferrer"
                className="mt-6 inline-flex items-center gap-2 bg-forest hover:bg-forest-dark text-white font-sans font-semibold text-sm px-5 py-3 rounded-xl transition-all duration-200 hover:scale-[1.02] cursor-pointer whitespace-nowrap"
              >
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-navigation-line text-white text-sm" />
                </div>
                {t("map.open_btn")}
              </a>
            </div>
          </div>

          {/* Right panel — Google Map */}
          <div className="lg:col-span-3 min-h-[480px] relative">
            <iframe
              title="Лесная поляна на карте"
              src="https://maps.google.com/maps?q=53.40865,28.53325&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
