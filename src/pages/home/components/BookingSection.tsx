import { useState, useRef, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";

const FORM_URL = "https://readdy.ai/api/form/d70pfscciedc9e24mhsg";
const GUESTS_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20, 30, 50, 90];

const MONTHS_RU = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];
const DAYS_SHORT = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

function toYMD(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function daysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function weekdayMon(date: Date): number {
  return (date.getDay() + 6) % 7;
}

function formatDisplay(ymd: string): string {
  return ymd.split("-").reverse().join(".");
}

function nightsLabel(n: number): string {
  if (n === 1) return "1 ночь";
  if (n < 5) return `${n} ночи`;
  return `${n} ночей`;
}

interface CalendarProps {
  checkIn: string | null;
  checkOut: string | null;
  onChange: (ci: string | null, co: string | null) => void;
}

function RangeCalendar({ checkIn, checkOut, onChange }: CalendarProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayYMD = toYMD(today);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [hovered, setHovered] = useState<string | null>(null);

  const selecting = !!checkIn && !checkOut;

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else setViewMonth((m) => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else setViewMonth((m) => m + 1);
  };

  const handleDayClick = (ymd: string) => {
    if (!checkIn || (checkIn && checkOut)) {
      onChange(ymd, null);
    } else {
      if (ymd === checkIn) onChange(null, null);
      else if (ymd < checkIn) onChange(ymd, checkIn);
      else onChange(checkIn, ymd);
    }
  };

  const effectiveEnd = selecting ? hovered : checkOut;

  const inRange = (ymd: string): boolean => {
    if (!checkIn || !effectiveEnd) return false;
    const [a, b] =
      checkIn <= effectiveEnd
        ? [checkIn, effectiveEnd]
        : [effectiveEnd, checkIn];
    return ymd > a && ymd < b;
  };

  const isStart = (ymd: string) => ymd === checkIn;
  const isEnd = (ymd: string) =>
    !!effectiveEnd && ymd === effectiveEnd && ymd !== checkIn;

  // Build weeks (rows of 7)
  const firstDay = new Date(viewYear, viewMonth, 1);
  const totalDays = daysInMonth(viewYear, viewMonth);
  const startOffset = weekdayMon(firstDay);

  type Cell = { ymd: string; day: number } | null;
  const flat: Cell[] = [];
  for (let i = 0; i < startOffset; i++) flat.push(null);
  for (let d = 1; d <= totalDays; d++) {
    flat.push({ ymd: toYMD(new Date(viewYear, viewMonth, d)), day: d });
  }
  while (flat.length % 7 !== 0) flat.push(null);

  const weeks: Cell[][] = [];
  for (let i = 0; i < flat.length; i += 7) weeks.push(flat.slice(i, i + 7));

  const canGoPrev = !(
    viewYear === today.getFullYear() && viewMonth === today.getMonth()
  );

  const CELL_SIZE = 36;

  return (
    <div style={{ userSelect: "none" }}>
      {/* Month nav */}
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={prevMonth}
          disabled={!canGoPrev}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-forest/10 transition-colors text-bark/50 hover:text-forest disabled:opacity-20 disabled:cursor-not-allowed"
        >
          <i className="ri-arrow-left-s-line text-lg" />
        </button>
        <span className="font-serif text-forest font-semibold text-base">
          {MONTHS_RU[viewMonth]} {viewYear}
        </span>
        <button
          type="button"
          onClick={nextMonth}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-forest/10 transition-colors text-bark/50 hover:text-forest"
        >
          <i className="ri-arrow-right-s-line text-lg" />
        </button>
      </div>

      {/* Calendar table */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          tableLayout: "fixed",
        }}
      >
        <thead>
          <tr>
            {DAYS_SHORT.map((d, i) => (
              <th
                key={d}
                style={{
                  padding: "0 0 8px",
                  textAlign: "center",
                  width: `${100 / 7}%`,
                }}
                className={`font-sans text-xs font-semibold ${i >= 5 ? "text-rose-400/60" : "text-bark/40"}`}
              >
                {d}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, wi) => (
            <tr key={wi}>
              {week.map((cell, ci) => {
                if (!cell)
                  return (
                    <td key={ci} style={{ height: CELL_SIZE, padding: 0 }} />
                  );

                const { ymd, day } = cell;
                const past = ymd < todayYMD;
                const start = isStart(ymd);
                const end = isEnd(ymd);
                const range = inRange(ymd);
                const isWeekend = ci >= 5;
                const isFirstCol = ci === 0;
                const isLastCol = ci === 6;

                // Range band
                const showBand =
                  range ||
                  (start && effectiveEnd && checkIn !== effectiveEnd) ||
                  (end && checkIn !== effectiveEnd);
                const roundLeft =
                  (start && effectiveEnd && checkIn !== effectiveEnd) ||
                  (range && isFirstCol);
                const roundRight =
                  (end && checkIn !== effectiveEnd) || (range && isLastCol);

                const bandStyle: React.CSSProperties = showBand
                  ? {
                      backgroundColor: "rgba(45,90,27,0.1)",
                      borderRadius: `${roundLeft ? "50%" : "0"} ${roundRight ? "50%" : "0"} ${roundRight ? "50%" : "0"} ${roundLeft ? "50%" : "0"}`,
                    }
                  : {};

                // Button style
                let btnBg = "";
                let btnColor = "";

                if (start || end) {
                  btnBg = "#2d5a1b";
                  btnColor = "#fff";
                } else if (past) {
                  btnColor = "rgba(139,94,60,0.22)";
                } else if (isWeekend) {
                  btnColor = "rgba(244,63,94,0.5)";
                } else {
                  btnColor = "rgba(139,94,60,0.75)";
                }

                return (
                  <td
                    key={ymd}
                    style={{
                      height: CELL_SIZE,
                      padding: 0,
                      textAlign: "center",
                      ...bandStyle,
                    }}
                  >
                    <button
                      type="button"
                      disabled={past}
                      onClick={() => !past && handleDayClick(ymd)}
                      onMouseEnter={() => selecting && !past && setHovered(ymd)}
                      onMouseLeave={() => selecting && setHovered(null)}
                      style={{
                        width: CELL_SIZE,
                        height: CELL_SIZE,
                        borderRadius: "50%",
                        border: "none",
                        backgroundColor: start || end ? btnBg : "transparent",
                        color: start || end ? btnColor : btnColor,
                        fontFamily: "Nunito, sans-serif",
                        fontSize: "13px",
                        fontWeight: start || end ? 600 : range ? 500 : 400,
                        cursor: past ? "not-allowed" : "pointer",
                        transition: "background 0.1s",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative",
                        zIndex: 1,
                      }}
                      onMouseOver={(e) => {
                        if (!past && !start && !end) {
                          (
                            e.currentTarget as HTMLButtonElement
                          ).style.backgroundColor = "rgba(45,90,27,0.1)";
                        }
                      }}
                      onMouseOut={(e) => {
                        if (!past && !start && !end) {
                          (
                            e.currentTarget as HTMLButtonElement
                          ).style.backgroundColor = "transparent";
                        }
                      }}
                    >
                      {day}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Selection summary */}
      <div className="mt-3 pt-3 border-t border-cream-dark flex items-center justify-center gap-3 flex-wrap min-h-[28px]">
        {!checkIn && (
          <span className="font-sans text-bark/40 text-xs">
            Выберите дату заезда
          </span>
        )}
        {checkIn && !checkOut && !hovered && (
          <span className="font-sans text-bark/40 text-xs">
            Заезд{" "}
            <span className="text-forest font-semibold">
              {formatDisplay(checkIn)}
            </span>{" "}
            · выберите дату выезда
          </span>
        )}
        {checkIn && (checkOut || hovered) && (
          <>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-forest shrink-0" />
              <span className="font-sans text-bark/60 text-xs">
                Заезд:{" "}
                <span className="text-forest font-semibold">
                  {formatDisplay(checkIn)}
                </span>
              </span>
            </div>
            <div className="w-3 h-px bg-bark/20" />
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-forest shrink-0" />
              <span className="font-sans text-bark/60 text-xs">
                Выезд:{" "}
                <span className="text-forest font-semibold">
                  {formatDisplay((checkOut || hovered)!)}
                </span>
              </span>
            </div>
            {checkOut &&
              (() => {
                const n = Math.round(
                  (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
                    86400000,
                );
                return n > 0 ? (
                  <>
                    <div className="w-3 h-px bg-bark/20" />
                    <span className="font-sans text-meadow text-xs font-semibold bg-meadow/10 px-2 py-0.5 rounded-full">
                      {nightsLabel(n)}
                    </span>
                  </>
                ) : null;
              })()}
          </>
        )}
      </div>
    </div>
  );
}

export default function BookingSection() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkIn, setCheckIn] = useState<string | null>(null);
  const [checkOut, setCheckOut] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!checkIn || !checkOut) return;
    setLoading(true);
    const data = new URLSearchParams();
    new FormData(e.currentTarget).forEach((v, k) =>
      data.append(k, v.toString()),
    );
    data.set("checkin", checkIn);
    data.set("checkout", checkOut);
    try {
      await fetch(FORM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: data.toString(),
      });
    } catch {}
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="booking" className="py-20 bg-cream-light" ref={sectionRef}>
      <div className="max-w-3xl mx-auto px-6">
        {/* Booking card */}
        <div
          className={`bg-white rounded-2xl p-6 md:p-8 border border-cream-dark transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h3 className="font-serif text-xl text-forest font-semibold mb-6 text-center">
            {t("booking.title")}
          </h3>

          {submitted ? (
            <div className="text-center py-8">
              <div className="w-14 h-14 flex items-center justify-center bg-meadow/15 rounded-full mx-auto mb-4">
                <i className="ri-checkbox-circle-line text-meadow text-2xl" />
              </div>
              <p className="font-sans text-forest font-medium">
                {t("booking.success")}
              </p>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              data-readdy-form
              className="space-y-5"
            >
              {/* Calendar — compact, centered */}
              <div>
                <label className="block font-sans text-bark/70 text-xs font-semibold uppercase tracking-wider mb-2">
                  Даты проживания
                </label>
                <div
                  className="border border-cream-dark rounded-xl bg-[#fefef8]"
                  style={{ padding: "16px 20px" }}
                >
                  <RangeCalendar
                    checkIn={checkIn}
                    checkOut={checkOut}
                    onChange={(ci, co) => {
                      setCheckIn(ci);
                      setCheckOut(co);
                    }}
                  />
                </div>
                <input type="hidden" name="checkin" value={checkIn ?? ""} />
                <input type="hidden" name="checkout" value={checkOut ?? ""} />
              </div>

              {/* Name + Guests */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-bark/70 text-xs font-semibold uppercase tracking-wider mb-1.5">
                    {t("booking.name")}
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full border border-cream-dark rounded-lg px-4 py-2.5 font-sans text-sm text-bark bg-[#fefef8] focus:outline-none focus:border-meadow transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-sans text-bark/70 text-xs font-semibold uppercase tracking-wider mb-1.5">
                    {t("booking.guests")}
                  </label>
                  <select
                    name="guests"
                    required
                    className="w-full border border-cream-dark rounded-lg px-4 py-2.5 font-sans text-sm text-bark bg-[#fefef8] focus:outline-none focus:border-meadow transition-colors cursor-pointer"
                  >
                    {GUESTS_OPTIONS.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block font-sans text-bark/70 text-xs font-semibold uppercase tracking-wider mb-1.5">
                  {t("booking.email")}
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full border border-cream-dark rounded-lg px-4 py-2.5 font-sans text-sm text-bark bg-[#fefef8] focus:outline-none focus:border-meadow transition-colors"
                />
              </div>

              {/* Submit */}
              <div className="flex justify-center pt-1">
                <button
                  type="submit"
                  disabled={loading || !checkIn || !checkOut}
                  className="bg-forest hover:bg-forest-dark text-white font-sans font-semibold px-10 py-3.5 rounded-full text-sm transition-all duration-300 hover:scale-105 cursor-pointer whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed disabled:scale-100 flex items-center gap-2"
                >
                  {loading && <i className="ri-loader-4-line animate-spin" />}
                  {loading ? "Отправляем..." : t("booking.btn")}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Description
        <div
          className={`text-center mt-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="font-sans text-meadow text-xs font-semibold tracking-widest uppercase mb-3 block">
            Агроусадьба
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-forest font-semibold mb-4 leading-tight">
            {t("desc.title")}
          </h2>
          <p className="font-sans text-bark/80 text-base leading-relaxed max-w-xl mx-auto">
            {t("desc.text")}
          </p>
        </div> */}
      </div>
    </section>
  );
}
