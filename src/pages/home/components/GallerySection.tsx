import { useRef, useEffect, useState, useCallback } from "react";
import { useLanguage } from "../context/LanguageContext";

const GALLERY_IMAGES = [
  {
    src: "/banket.png",
    thumb: "/banket.png",
    label: "Веранда",
  },
  {
    src: "/kacheli.png",
    thumb: "/kacheli.png",
    label: "Качели",
  },
  {
    src: "/shashlik.png",
    thumb: "/shashlik.png",
    label: "Шашлык",
  },
  {
    src: "/cvadro.png",
    thumb: "/cvadro.png",
    label: "Квадроциклы",
  },
  {
    src: "/velo.png",
    thumb: "/velo.png",
    label: "Велосипеды",
  },
  {
    src: "/lake.png",
    thumb: "/lake.png",
    label: "Река",
  },
];

export default function GallerySection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [displayed, setDisplayed] = useState(0);
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);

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

  const startAuto = useCallback(() => {
    if (autoRef.current) clearInterval(autoRef.current);
    autoRef.current = setInterval(() => {
      setDirection("right");
      setCurrent((p) => (p + 1) % GALLERY_IMAGES.length);
    }, 5000);
  }, []);

  useEffect(() => {
    startAuto();
    return () => {
      if (autoRef.current) clearInterval(autoRef.current);
    };
  }, [startAuto]);

  // smooth slide transition
  useEffect(() => {
    if (current === displayed) return;
    setIsAnimating(true);
    const t = setTimeout(() => {
      setDisplayed(current);
      setIsAnimating(false);
    }, 350);
    return () => clearTimeout(t);
  }, [current, displayed]);

  const navigate = (dir: "left" | "right") => {
    if (isAnimating) return;
    setDirection(dir);
    if (dir === "right") {
      setCurrent((p) => (p + 1) % GALLERY_IMAGES.length);
    } else {
      setCurrent(
        (p) => (p - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length,
      );
    }
    startAuto();
  };

  const goTo = (idx: number) => {
    if (isAnimating || idx === current) return;
    setDirection(idx > current ? "right" : "left");
    setCurrent(idx);
    startAuto();
  };

  // Keyboard support for lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") navigate("right");
      if (e.key === "ArrowLeft") navigate("left");
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [lightboxOpen, isAnimating, current]);

  const slideStyle: React.CSSProperties = {
    opacity: isAnimating ? 0 : 1,
    transform: isAnimating
      ? `translateX(${direction === "right" ? "-2%" : "2%"})`
      : "translateX(0)",
    transition: "opacity 0.35s ease, transform 0.35s ease",
  };

  return (
    <section id="gallery" className="py-24 bg-[#f7f4ef]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <span className="font-sans text-meadow text-xs font-semibold tracking-widest uppercase mb-3 block">
            {t("gallery.label")}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-forest font-semibold leading-tight">
            {t("gallery.title")}
          </h2>
        </div>

        {/* Slider */}
        <div
          className={`transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Main slide */}
          <div
            className="relative rounded-2xl overflow-hidden group"
            style={{ aspectRatio: "16/7" }}
          >
            {/* Blurred background */}
            <img
              src={GALLERY_IMAGES[displayed].src}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover scale-110"
              style={{
                filter: "blur(24px)",
                opacity: 0.75,
                transition: "opacity 0.35s ease",
              }}
            />
            <div className="absolute inset-0 bg-black/10" />
            <div
              style={slideStyle}
              className="relative z-10 w-full h-full flex items-center justify-center"
            >
              <img
                src={GALLERY_IMAGES[displayed].src}
                alt={GALLERY_IMAGES[displayed].label}
                className="max-w-full max-h-full object-contain"
              />
            </div>

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

            {/* Alt label */}
            <div className="absolute bottom-6 left-8 text-white">
              <span className="font-serif text-xl font-semibold drop-shadow">
                {GALLERY_IMAGES[displayed].label}
              </span>
              <span className="ml-3 font-sans text-sm text-white/60">
                {displayed + 1} / {GALLERY_IMAGES.length}
              </span>
            </div>

            {/* Expand button */}
            <button
              onClick={() => setLightboxOpen(true)}
              className="z-10 absolute bottom-6 right-8 w-10 h-10 flex items-center justify-center bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full text-white transition-all duration-200 cursor-pointer opacity-0 group-hover:opacity-100"
            >
              <i className="ri-fullscreen-line text-lg" />
            </button>

            {/* Prev */}
            <button
              onClick={() => navigate("left")}
              className="z-10 absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full text-white transition-all duration-200 cursor-pointer opacity-0 group-hover:opacity-100"
            >
              <i className="ri-arrow-left-s-line text-2xl" />
            </button>

            {/* Next */}
            <button
              onClick={() => navigate("right")}
              className="z-10 absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full text-white transition-all duration-200 cursor-pointer opacity-0 group-hover:opacity-100"
            >
              <i className="ri-arrow-right-s-line text-2xl" />
            </button>

            {/* Progress bar */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/20">
              <div
                className="h-full bg-white/70 transition-none"
                style={{
                  width: `${((current + 1) / GALLERY_IMAGES.length) * 100}%`,
                  transition: "width 0.4s ease",
                }}
              />
            </div>
          </div>

          {/* Thumbnails */}
          <div className="mt-4 grid grid-cols-6 gap-2">
            {GALLERY_IMAGES.map((img, idx) => (
              <button
                key={img.src}
                onClick={() => goTo(idx)}
                className={`relative rounded-lg overflow-hidden cursor-pointer transition-all duration-200 ${
                  idx === current
                    ? "ring-2 ring-forest ring-offset-2 ring-offset-[#f7f4ef]"
                    : "opacity-60 hover:opacity-100"
                }`}
                style={{ aspectRatio: "3/2" }}
              >
                <img
                  src={img.thumb}
                  alt={img.label}
                  className="w-full h-full object-cover object-center"
                />
              </button>
            ))}
          </div>

          {/* Dot navigation */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {GALLERY_IMAGES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goTo(idx)}
                className={`rounded-full transition-all duration-300 cursor-pointer ${
                  idx === current
                    ? "bg-forest w-6 h-2"
                    : "bg-stone-300 hover:bg-stone-400 w-2 h-2"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-5 right-5 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/25 text-white transition-all cursor-pointer z-10"
          >
            <i className="ri-close-line text-xl" />
          </button>

          <div className="absolute top-5 left-1/2 -translate-x-1/2 text-white/60 font-sans text-sm">
            {current + 1} / {GALLERY_IMAGES.length} &nbsp;·&nbsp;{" "}
            {GALLERY_IMAGES[current].alt}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate("left");
            }}
            className="absolute left-5 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/25 text-white transition-all cursor-pointer z-10"
          >
            <i className="ri-arrow-left-s-line text-2xl" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate("right");
            }}
            className="absolute right-5 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/25 text-white transition-all cursor-pointer z-10"
          >
            <i className="ri-arrow-right-s-line text-2xl" />
          </button>

          <div
            className="max-w-6xl max-h-[85vh] w-full mx-20 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
            style={slideStyle}
          >
            <img
              src={GALLERY_IMAGES[displayed].src}
              alt={GALLERY_IMAGES[displayed].alt}
              className="max-w-full max-h-[85vh] object-contain rounded-xl"
            />
          </div>

          {/* Lightbox thumbnails */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2">
            {GALLERY_IMAGES.map((img, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  goTo(idx);
                }}
                className={`w-12 h-8 rounded overflow-hidden cursor-pointer transition-all duration-200 ${
                  idx === current
                    ? "ring-2 ring-white"
                    : "opacity-50 hover:opacity-80"
                }`}
              >
                <img
                  src={img.thumb}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
