import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="relative min-h-screen bg-cream flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      {/* Big background 404 number */}
      <span
        className="absolute font-serif font-bold text-forest select-none pointer-events-none"
        style={{
          fontSize: "clamp(7rem, 20vw, 14rem)",
          opacity: 0.08,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -58%)",
          lineHeight: 1,
          letterSpacing: "-0.02em",
        }}
      >
        404
      </span>

      {/* Content */}
      <div className="relative z-10 max-w-lg">
        {/* Badge */}
        <span className="font-sans text-meadow text-xs font-semibold tracking-widest uppercase mb-4 block">
          Ошибка 404
        </span>

        {/* Title */}
        <h1 className="font-serif text-4xl md:text-5xl text-forest font-semibold leading-tight mb-5">
          Страница ушла
          <br />в лес
        </h1>

        {/* Description */}
        <p className="font-sans text-bark/70 text-base leading-relaxed mb-6">
          Кажется, эта тропинка ведёт в никуда. Страница, которую вы ищете, не
          существует или была перенесена.
        </p>

        {/* Accent card */}
        <div className="inline-flex items-center gap-2 bg-cream-light border border-cream-dark rounded-xl px-4 py-2.5 mb-8">
          <i className="ri-home-4-line text-forest text-sm" />
          <span className="font-sans text-bark/60 text-xs">
            «Лесная поляна» · Могилевская обл., Осиповичи
          </span>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-forest hover:bg-forest-dark text-white font-sans font-semibold text-sm px-6 py-3 rounded-xl transition-all duration-200 hover:scale-[1.02]"
          >
            <i className="ri-home-4-line text-white text-sm" />
            На главную
          </Link>
          <Link
            to="/#about"
            className="inline-flex items-center gap-2 border border-forest/25 hover:border-forest/50 text-forest font-sans font-semibold text-sm px-6 py-3 rounded-xl transition-all duration-200 hover:bg-forest/5"
          >
            <i className="ri-information-line text-sm" />
            Об усадьбе
          </Link>
        </div>
      </div>

      {/* Trees illustration */}
      <svg
        className="absolute bottom-0 left-0 right-0 w-full pointer-events-none"
        viewBox="0 0 1440 200"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMax slice"
        style={{ height: "160px" }}
      >
        <g opacity="0.12" fill="#2d5a1b">
          <polygon points="80,200 120,100 160,200" />
          <polygon points="90,200 120,78 150,200" />
          <rect
            x="115"
            y="190"
            width="10"
            height="16"
            fill="#8b5e3c"
            opacity="0.5"
          />
          <polygon points="200,200 250,88 300,200" />
          <polygon points="215,200 250,62 285,200" />
          <rect
            x="244"
            y="190"
            width="12"
            height="18"
            fill="#8b5e3c"
            opacity="0.5"
          />
          <polygon points="330,200 362,112 394,200" />
          <polygon points="340,200 362,92 384,200" />
          <rect
            x="357"
            y="190"
            width="10"
            height="15"
            fill="#8b5e3c"
            opacity="0.5"
          />
          <polygon points="580,200 640,68 700,200" />
          <polygon points="595,200 640,44 685,200" />
          <rect
            x="633"
            y="190"
            width="14"
            height="20"
            fill="#8b5e3c"
            opacity="0.5"
          />
          <polygon points="740,200 778,104 816,200" />
          <polygon points="752,200 778,80 804,200" />
          <rect
            x="773"
            y="190"
            width="10"
            height="17"
            fill="#8b5e3c"
            opacity="0.5"
          />
          <polygon points="1000,200 1050,78 1100,200" />
          <polygon points="1015,200 1050,53 1085,200" />
          <rect
            x="1044"
            y="190"
            width="12"
            height="20"
            fill="#8b5e3c"
            opacity="0.5"
          />
          <polygon points="1150,200 1186,108 1222,200" />
          <polygon points="1160,200 1186,86 1212,200" />
          <rect
            x="1181"
            y="190"
            width="10"
            height="16"
            fill="#8b5e3c"
            opacity="0.5"
          />
          <polygon points="1300,200 1352,73 1404,200" />
          <polygon points="1315,200 1352,50 1389,200" />
          <rect
            x="1346"
            y="190"
            width="12"
            height="20"
            fill="#8b5e3c"
            opacity="0.5"
          />
        </g>
        <rect
          x="0"
          y="194"
          width="1440"
          height="10"
          fill="#2d5a1b"
          opacity="0.07"
        />
      </svg>
    </div>
  );
}
