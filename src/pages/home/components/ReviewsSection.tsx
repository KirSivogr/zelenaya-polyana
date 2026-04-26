import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

interface Review {
  id: number;
  nameRu: string;
  nameEn: string;
  locationRu: string;
  locationEn: string;
  rating: number;
  textRu: string;
  textEn: string;
  dateRu: string;
  dateEn: string;
  avatar: string;
  stay: "hotel" | "house1" | "house2";
}

const reviews: Review[] = [
  {
    id: 1,
    nameRu: "Екатерина М.",
    nameEn: "Ekaterina M.",
    locationRu: "Минск",
    locationEn: "Minsk",
    rating: 5,
    textRu:
      "Провели здесь выходные всей семьёй — это было незабываемо! Воздух чистейший, дети в восторге от кроликов и козочек. Баня просто шикарная, а хозяева встретили нас как родных. Обязательно вернёмся на Новый год!",
    textEn:
      "Spent the weekend here with the whole family — it was unforgettable! The air is so clean, the kids loved the rabbits and goats. The sauna is amazing, and the hosts welcomed us like family. We'll definitely be back for New Year!",
    dateRu: "Сентябрь 2025",
    dateEn: "September 2025",
    avatar:
      "https://readdy.ai/api/search-image?query=warm%20friendly%20woman%20portrait%20natural%20light%20soft%20smile%20outdoor%20nature%20background%2035%20years%20old%20professional%20headshot%20realistic&width=80&height=80&seq=avatar1lp&orientation=squarish",
    stay: "house2",
  },
  {
    id: 2,
    nameRu: "Алексей и Марина",
    nameEn: "Alexei & Marina",
    locationRu: "Могилёв",
    locationEn: "Mogilev",
    rating: 5,
    textRu:
      "Устраивали здесь свадьбу на 60 человек. Всё прошло на высшем уровне! Место сказочное, персонал помог с организацией. Гости до сих пор вспоминают этот день. Природа вокруг — просто сказка.",
    textEn:
      "We held our wedding here for 60 guests. Everything was top-notch! The venue is magical, the staff helped with the organization. Guests still talk about that day. The surrounding nature is simply fairy-tale like.",
    dateRu: "Август 2025",
    dateEn: "August 2025",
    avatar:
      "https://readdy.ai/api/search-image?query=happy%20couple%20portrait%20outdoors%20summer%20forest%20background%20warm%20natural%20light%20smiling%20cheerful%20casual%20style%20realistic%20photo&width=80&height=80&seq=avatar2lp&orientation=squarish",
    stay: "house1",
  },
  {
    id: 3,
    nameRu: "Дмитрий К.",
    nameEn: "Dmitry K.",
    locationRu: "Гомель",
    locationEn: "Gomel",
    rating: 5,
    textRu:
      "Приезжали с компанией на корпоратив. Мангальная зона, баня, рыбалка — три дня пролетели незаметно. Природа вокруг потрясающая, тишина и покой. Уже планируем следующий выезд!",
    textEn:
      "Came here with colleagues for a corporate retreat. BBQ zone, sauna, fishing — three days flew by. The surrounding nature is stunning, so peaceful and quiet. We're already planning the next trip!",
    dateRu: "Июль 2025",
    dateEn: "July 2025",
    avatar:
      "https://readdy.ai/api/search-image?query=friendly%20man%20portrait%20natural%20outdoor%20light%20warm%20smile%2040%20years%20old%20casual%20clothes%20forest%20background%20realistic%20headshot&width=80&height=80&seq=avatar3lp&orientation=squarish",
    stay: "hotel",
  },
  {
    id: 4,
    nameRu: "Ольга В.",
    nameEn: "Olga V.",
    locationRu: "Брест",
    locationEn: "Brest",
    rating: 5,
    textRu:
      "Останавливалась с подругами на 4 дня. Двухэтажный домик очень уютный и просторный. Утром кофе на веранде с видом на лес — это что-то особенное. Хочу вернуться уже зимой, когда всё в снегу!",
    textEn:
      "Stayed with girlfriends for 4 days. The two-story house is very cozy and spacious. Morning coffee on the porch with a forest view is something special. I want to come back in winter when everything is covered in snow!",
    dateRu: "Октябрь 2025",
    dateEn: "October 2025",
    avatar:
      "https://readdy.ai/api/search-image?query=young%20cheerful%20woman%20portrait%20warm%20outdoor%20light%20autumn%20forest%20background%20natural%20smile%20modern%20casual%20style%20realistic%20photo&width=80&height=80&seq=avatar4lp&orientation=squarish",
    stay: "house2",
  },
  {
    id: 5,
    nameRu: "Игорь и Наталья",
    nameEn: "Igor & Natalya",
    locationRu: "Витебск",
    locationEn: "Vitebsk",
    rating: 5,
    textRu:
      "Отмечали юбилей. Хозяева украсили беседку и приготовили сюрприз. Рыбалка на рассвете — просто мечта! Домики чистые, бельё свежее, завтрак вкусный. Высший балл за гостеприимство!",
    textEn:
      "Celebrated an anniversary. The hosts decorated the gazebo and prepared a surprise. Fishing at dawn is just a dream! The cottages are clean, fresh linen, delicious breakfast. Top marks for hospitality!",
    dateRu: "Июнь 2025",
    dateEn: "June 2025",
    avatar:
      "https://readdy.ai/api/search-image?query=mature%20couple%20smiling%20warm%20portrait%20outdoor%20nature%20summer%20day%20casual%20clothes%20happy%20relaxed%20expression%20realistic%20photo%20headshot&width=80&height=80&seq=avatar5lp&orientation=squarish",
    stay: "house1",
  },
  {
    id: 6,
    nameRu: "Андрей Р.",
    nameEn: "Andrei R.",
    locationRu: "Гродно",
    locationEn: "Grodno",
    rating: 4,
    textRu:
      "Отличное место для перезагрузки! Приезжал один, хотел побыть в тишине и на природе. Номер комфортный, еда вкусная. Прогулки по лесу просто восстанавливают силы. Рекомендую всем, кто устал от города.",
    textEn:
      "Excellent place to recharge! Came alone, wanted some peace and nature. Room is comfortable, food is tasty. Forest walks are truly restorative. I recommend it to anyone tired of the city.",
    dateRu: "Май 2025",
    dateEn: "May 2025",
    avatar:
      "https://readdy.ai/api/search-image?query=relaxed%20man%20portrait%20outdoor%20green%20nature%20background%20warm%20sunlight%20casual%20smile%2030%20years%20old%20realistic%20headshot%20photography&width=80&height=80&seq=avatar6lp&orientation=squarish",
    stay: "hotel",
  },
];

const stayLabels: Record<string, { ru: string; en: string }> = {
  hotel: { ru: "Гостиничный номер", en: "Hotel room" },
  house1: { ru: "Одноэтажный дом", en: "Single-story house" },
  house2: { ru: "Двухэтажный дом", en: "Two-story house" },
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <div key={star} className="w-4 h-4 flex items-center justify-center">
          <i
            className={`ri-star-fill text-sm ${
              star <= rating ? "text-amber-400" : "text-stone-300"
            }`}
          />
        </div>
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const { t, lang } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  const visibleCount = 3;
  const maxIndex = reviews.length - visibleCount;

  const handlePrev = () => setActiveIndex((i) => Math.max(0, i - 1));
  const handleNext = () => setActiveIndex((i) => Math.min(maxIndex, i + 1));

  const visible = reviews.slice(activeIndex, activeIndex + visibleCount);

  const totalRatings = reviews.reduce((s, r) => s + r.rating, 0);
  const avgRating = (totalRatings / reviews.length).toFixed(1);

  return (
    <section id="reviews" className="py-20 bg-[#fefef2]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block font-sans text-xs font-semibold tracking-[0.2em] uppercase text-meadow mb-3">
            {t("reviews.label")}
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-forest-dark font-semibold mb-4">
            {t("reviews.title")}
          </h2>

          {/* Aggregate rating */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="text-center">
              <p className="font-serif text-5xl font-bold text-forest-dark leading-none">
                {avgRating}
              </p>
              <div className="flex items-center justify-center gap-0.5 mt-1.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <div
                    key={s}
                    className="w-5 h-5 flex items-center justify-center"
                  >
                    <i className="ri-star-fill text-base text-amber-400" />
                  </div>
                ))}
              </div>
              <p className="font-sans text-stone-500 text-xs mt-1">
                {lang === "ru"
                  ? `${reviews.length} отзывов`
                  : `${reviews.length} reviews`}
              </p>
            </div>
            <div className="w-px h-12 bg-stone-300" />
            <div className="text-left">
              {[5, 4, 3].map((star) => {
                const count = reviews.filter((r) => r.rating === star).length;
                const pct = Math.round((count / reviews.length) * 100);
                return (
                  <div key={star} className="flex items-center gap-2 mb-1">
                    <span className="font-sans text-xs text-stone-500 w-4">
                      {star}
                    </span>
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-star-fill text-xs text-amber-400" />
                    </div>
                    <div className="w-28 h-1.5 bg-stone-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-400 rounded-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="font-sans text-xs text-stone-400">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {visible.map((review, idx) => (
            <article
              key={review.id}
              className="bg-white rounded-2xl p-6 flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-300 border border-stone-100"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {/* Top: avatar + name + rating */}
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 shrink-0 rounded-full overflow-hidden">
                  <img
                    src={review.avatar}
                    alt={lang === "ru" ? review.nameRu : review.nameEn}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-sans font-semibold text-forest-dark text-sm leading-tight">
                    {lang === "ru" ? review.nameRu : review.nameEn}
                  </p>
                  <p className="font-sans text-xs text-stone-400 mt-0.5">
                    {lang === "ru" ? review.locationRu : review.locationEn}
                  </p>
                  <div className="mt-1.5">
                    <StarRating rating={review.rating} />
                  </div>
                </div>
                <div className="w-8 h-8 flex items-center justify-center text-meadow/30">
                  <i className="ri-double-quotes-l text-3xl leading-none" />
                </div>
              </div>

              {/* Text */}
              <p className="font-sans text-stone-600 text-sm leading-relaxed flex-1">
                {lang === "ru" ? review.textRu : review.textEn}
              </p>

              {/* Bottom: stay type + date */}
              <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                <span className="inline-flex items-center gap-1.5 bg-[#f5f5e2] text-stone-600 text-xs font-sans px-2.5 py-1 rounded-full">
                  <div className="w-3.5 h-3.5 flex items-center justify-center">
                    <i className="ri-home-2-line text-meadow text-xs" />
                  </div>
                  {lang === "ru"
                    ? stayLabels[review.stay].ru
                    : stayLabels[review.stay].en}
                </span>
                <span className="font-sans text-xs text-stone-400">
                  {lang === "ru" ? review.dateRu : review.dateEn}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={handlePrev}
            disabled={activeIndex === 0}
            className="w-10 h-10 flex items-center justify-center rounded-full border border-stone-300 hover:border-meadow hover:text-meadow transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer text-stone-500"
          >
            <div className="w-5 h-5 flex items-center justify-center">
              <i className="ri-arrow-left-s-line text-lg" />
            </div>
          </button>

          <div className="flex items-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`rounded-full transition-all duration-300 cursor-pointer ${
                  i === activeIndex
                    ? "w-6 h-2 bg-meadow"
                    : "w-2 h-2 bg-stone-300 hover:bg-meadow/50"
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={activeIndex === maxIndex}
            className="w-10 h-10 flex items-center justify-center rounded-full border border-stone-300 hover:border-meadow hover:text-meadow transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer text-stone-500"
          >
            <div className="w-5 h-5 flex items-center justify-center">
              <i className="ri-arrow-right-s-line text-lg" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
