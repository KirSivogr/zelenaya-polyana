import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../home/components/Header";
import { LanguageProvider } from "../home/context/LanguageContext";

interface SectionItem {
  text: string;
  sub?: string[];
}

interface RuleSection {
  id: string;
  number: string;
  title: string;
  icon: string;
  iconColor: string;
  accentColor: string;
  items: SectionItem[];
}

const SECTIONS: RuleSection[] = [
  {
    id: "general",
    number: "1",
    title: "Общие положения",
    icon: "ri-file-text-line",
    iconColor: "text-emerald-700",
    accentColor: "bg-emerald-700",
    items: [
      {
        text: "Размещение в номерном фонде Комплекса осуществляется при предъявлении оригинала документа, удостоверяющего личность (паспорт гражданина, вид на жительство).",
      },
      {
        text: "Причины отказа гостю в заселении:",
        sub: [
          "отсутствуют документы, удостоверяющие личность, документы просрочены или недействительны;",
          "отсутствует 100% оплата за номер в установленном порядке;",
          "гость отказывается соблюдать настоящие правила.",
        ],
      },
      {
        text: "Музыкальные, массовые и иные мероприятия могут проводиться по предварительному согласованию с администрацией Комплекса.",
      },
      {
        text: "Граждане, находящиеся в состоянии алкогольного опьянения или под воздействием наркотических средств, не обслуживаются.",
      },
    ],
  },
  {
    id: "payment",
    number: "2",
    title: "Плата за проживание",
    icon: "ri-money-dollar-circle-line",
    iconColor: "text-amber-700",
    accentColor: "bg-amber-700",
    items: [
      {
        text: "При заселении оплата производится полностью за весь период проживания. В случае решения Гостя о преждевременном выезде (по любым причинам) оплаченная стоимость не возвращается.",
      },
      {
        text: "Минимальный период пребывания: 1 сутки. Брони на выходные дни.",
      },
      {
        text: "Расчётный час — 12:00. Время заезда с 14:00 по местному времени; при заезде до 14:00 места предоставляются при наличии. Выезд из Комплекса — 12:00. Ранний заезд (с 10:00) — бесплатно по согласованию с администрацией; ранее 10:00 — дополнительная оплата в размере половины стоимости суток. Поздний выезд (до 16:00) — бесплатно по согласованию; позже 16:00 — дополнительная оплата в размере половины стоимости суток. При задержке с приездом более чем на 3 часа необходимо уведомить администрацию, иначе бронь может быть аннулирована, а аванс не возвращается.",
      },
      {
        text: "Оплата дополнительного места — по утверждённым тарифам. Дети до 6 лет без предоставления спального места размещаются бесплатно. Дети от 6 лет с дополнительным местом оплачиваются по тарифам.",
      },
    ],
  },
  {
    id: "pets",
    number: "3",
    title: "Проживание с животными",
    icon: "ri-footprint-line",
    iconColor: "text-stone-600",
    accentColor: "bg-stone-600",
    items: [
      {
        text: "Не разрешается:",
        sub: [
          "нахождение на территории Комплекса собак бойцовских пород;",
          "выгул без ошейников и поводков;",
          "выгул на детских площадках;",
          "вычёсывать и мыть животных в номерах, домах, а также в общих местах.",
        ],
      },
    ],
  },
  {
    id: "order",
    number: "4",
    title: "Порядок проживания",
    icon: "ri-shield-check-line",
    iconColor: "text-teal-700",
    accentColor: "bg-teal-700",
    items: [
      {
        text: "При нахождении на территории Клуба гости обязаны:",
      },
      {
        text: "Соблюдать правила поведения на территории Комплекса: правила санитарной гигиены, противопожарной безопасности, электробезопасности. Бережно относиться к окружающей среде. Уважать право на отдых других гостей, не оскорблять действиями и словами Гостей и персонал Комплекса.",
      },
      {
        text: "Бережно относиться к имуществу Комплекса.",
      },
      {
        text: "Обеспечить безопасность своих детей (опекаемых), самостоятельно контролировать их поведение, не оставлять их без сопровождения взрослых.",
      },
      {
        text: "Соблюдать чистоту в номере (Доме) и на территории Комплекса.",
      },
      {
        text: "Соблюдать тишину в номере и на территории Комплекса после 23:00, не беспокоить других Гостей.",
      },
      {
        text: "Покидая номер, закрывать водозаборные краны, выключать свет и другие электроприборы.",
      },
      {
        text: "При заселении сообщить администратору обо всех выявленных неисправностях инвентаря и оборудования. При отсутствии замечаний Гость несёт полную материальную ответственность за целостность и исправность всего имущества в помещении.",
      },
      {
        text: "Для гостей Комплекса недопустимо:",
        sub: [
          "курение в номерах во время проживания — нарушение влечёт штраф 200,00 (двести) белорусских рублей, который включается в окончательный расчёт при выселении;",
          "хранить в номере громоздкие вещи, оружие, наркотики, легковоспламеняющиеся, взрывчатые вещества/материалы и т.п.;",
          "оставлять в номере в своё отсутствие посторонних лиц, а также передавать им ключ от номера (дома);",
          "включать звукопроизводящую аппаратуру с громкостью, превосходящей слышимость в пределах варианта размещения;",
          "создавать неудобства и нарушать спокойствие других проживающих в Комплексе;",
          "запускать фейерверки без согласования с администрацией — согласование возможно только при предоставлении соответствующей документации;",
          "без разрешения администрации находиться на территории Комплекса с животными.",
        ],
      },
    ],
  },
  {
    id: "extra",
    number: "5",
    title: "Дополнительные сведения",
    icon: "ri-archive-line",
    iconColor: "text-rose-700",
    accentColor: "bg-rose-700",
    items: [
      {
        text: "Уборка номеров происходит по запросу. В случае возникновения такой необходимости, просьба сообщить администратору Комплекса.",
      },
      {
        text: "За причинённый материальный ущерб Гость отвечает в соответствии с законодательством Республики Беларусь в размере нанесённого ущерба, на месте и в полном объёме. В случае, если ущерб нанесён несовершеннолетними детьми, обязательства по возмещению несут родители, опекуны или иные законные представители.",
      },
      {
        text: "При обнаружении порчи имущества составляется Акт порчи имущества, в котором фиксируется объём нанесённого ущерба и определяется стоимость возмещения. Ущерб рассчитывается по рыночной стоимости испорченных вещей, имущества и оборудования. В ущерб также включаются необходимые транспортные расходы. Порча имущества, не указанного в Прейскуранте материальных ценностей, оценивается при составлении Акта.",
      },
      {
        text: "В случае, если Гость неоднократно нарушает правила пребывания, что приводит к материальным убыткам или создаёт неудобства для проживания других посетителей, администрация Комплекса имеет право прекратить проживание Гостя (осуществить выселение любыми законными способами) без компенсации оплаты неиспользованного проживания и услуг.",
      },
    ],
  },
];

function AnimatedSection({
  section,
  idx,
}: {
  section: RuleSection;
  idx: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.07 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      id={section.id}
      className={`transition-all duration-600 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${idx * 80}ms` }}
    >
      {/* Section header */}
      <div className="flex items-center gap-4 mb-6">
        <div
          className={`w-10 h-10 flex items-center justify-center ${section.accentColor} rounded-xl flex-shrink-0`}
        >
          <i className={`${section.icon} text-white text-lg`} />
        </div>
        <div className="flex items-baseline gap-3">
          <span className="font-sans text-xs font-bold text-stone-400 tracking-widest uppercase">
            {section.number}.
          </span>
          <h2 className="font-serif text-[#2d4a2d] text-2xl font-semibold leading-tight">
            {section.title}
          </h2>
        </div>
      </div>

      {/* Items */}
      <div className="space-y-4 pl-14">
        {section.items.map((item, i) => (
          <div key={i}>
            <p className="font-sans text-stone-600 text-[15px] leading-[1.75] tracking-[0.01em]">
              <span className="text-stone-400 font-medium mr-2 text-xs">
                {section.number}.{i + 1}
              </span>
              {item.text}
            </p>
            {item.sub && (
              <ul className="mt-3 space-y-2 pl-4 border-l-2 border-stone-200 ml-4">
                {item.sub.map((sub, si) => (
                  <li key={si} className="flex items-start gap-2.5">
                    <div className="w-4 h-4 flex items-center justify-center mt-[3px] flex-shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-stone-400 inline-block" />
                    </div>
                    <span className="font-sans text-stone-500 text-[14px] leading-relaxed">
                      {sub}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {/* Divider */}
      {idx < SECTIONS.length - 1 && (
        <div className="mt-10 border-b border-stone-100" />
      )}
    </div>
  );
}

export default function RulesPage() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#faf9f6]">
        <Header />

        {/* Hero */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://readdy.ai/api/search-image?query=tall%20pine%20trees%20forest%20soft%20natural%20sunlight%20filtering%20through%20green%20branches%20gentle%20light%20rays%20calm%20peaceful%20pine%20forest%20canopy%20no%20buildings%20no%20people%20no%20structures%20pure%20serene%20woodland%20atmosphere%20looking%20up%20at%20tall%20pines%20blue%20sky%20bokeh%20minimalist%20nature%20photography&width=1440&height=500&seq=rulespineforest44&orientation=landscape"
              alt="Лесная поляна — правила проживания"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#1a2e1a]/75 via-[#1a2e1a]/65 to-[#1a2e1a]/80" />
          </div>
          <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
            <span className="inline-block font-sans text-[#eac800] text-xs font-semibold tracking-widest uppercase mb-4">
              Документ
            </span>
            <h1 className="font-serif text-5xl md:text-6xl text-white font-semibold mb-5 leading-tight">
              Правила проживания
            </h1>
            <p className="font-sans text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
              Загородный комплекс «Лесная поляна»
            </p>
          </div>
        </section>

        {/* Sticky quick-nav */}
        <nav className="bg-white border-b border-stone-100 sticky top-0 z-30">
          <div className="max-w-5xl mx-auto px-6 overflow-x-auto">
            <div className="flex items-center gap-1 py-3 whitespace-nowrap">
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-sans text-xs text-stone-500 hover:text-[#2d4a2d] hover:bg-stone-50 transition-colors cursor-pointer whitespace-nowrap"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById(s.id)
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                >
                  <div className="w-3.5 h-3.5 flex items-center justify-center">
                    <i className={`${s.icon} text-xs`} />
                  </div>
                  {s.title}
                </a>
              ))}
            </div>
          </div>
        </nav>

        {/* Main content */}
        <main className="max-w-4xl mx-auto px-6 py-16">
          {/* Info note */}
          <div className="bg-amber-50 border border-amber-200/60 rounded-2xl px-6 py-5 mb-14 flex items-start gap-4">
            <div className="w-9 h-9 flex items-center justify-center bg-amber-100 rounded-xl flex-shrink-0 mt-0.5">
              <i className="ri-information-line text-amber-600 text-base" />
            </div>
            <p className="font-sans text-stone-600 text-sm leading-relaxed">
              Пожалуйста, внимательно ознакомьтесь с правилами перед заселением.
              Соблюдение правил обеспечивает комфортный отдых для всех гостей
              Комплекса.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-10">
            {SECTIONS.map((section, idx) => (
              <AnimatedSection key={section.id} section={section} idx={idx} />
            ))}
          </div>

          {/* Footer contact */}
          <div className="mt-16 bg-[#2d4a2d] rounded-2xl p-8 text-center">
            <div className="w-12 h-12 flex items-center justify-center bg-white/10 rounded-xl mx-auto mb-4">
              <i className="ri-customer-service-2-line text-white/80 text-xl" />
            </div>
            <h3 className="font-serif text-white text-2xl font-semibold mb-2">
              Остались вопросы?
            </h3>
            <p className="font-sans text-white/60 text-sm mb-6 max-w-md mx-auto leading-relaxed">
              Администрация Комплекса готова ответить на любые вопросы о
              правилах и условиях проживания.
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <a
                href="tel:+375441234567"
                className="inline-flex items-center gap-2 bg-[#eac800] hover:bg-[#d4b400] text-[#3a3000] font-sans font-semibold text-sm px-6 py-3 rounded-full transition-all duration-200 hover:scale-105 cursor-pointer whitespace-nowrap"
              >
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-phone-line text-sm" />
                </div>
                Позвонить
              </a>
              <Link
                to="/"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-sans font-semibold text-sm px-6 py-3 rounded-full transition-all duration-200 hover:scale-105 cursor-pointer whitespace-nowrap"
              >
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-arrow-left-line text-sm" />
                </div>
                На главную
              </Link>
            </div>
          </div>
        </main>
      </div>
    </LanguageProvider>
  );
}
