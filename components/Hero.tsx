import { GOOGLE_FORM_URL, EVENT_DATE, EVENT_CITY } from "@/lib/config";

function WireframeHead() {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      style={{ opacity: 0.85 }}
    >
      {/* Concentric ellipses — wide horizontal set */}
      <ellipse cx="100" cy="100" rx="55" ry="70" stroke="#F5EBD6" strokeWidth="0.6" />
      <ellipse cx="100" cy="100" rx="40" ry="70" stroke="#F5EBD6" strokeWidth="0.6" />
      <ellipse cx="100" cy="100" rx="20" ry="70" stroke="#F5EBD6" strokeWidth="0.6" />
      {/* Concentric ellipses — vertical set */}
      <ellipse cx="100" cy="100" rx="55" ry="50" stroke="#F5EBD6" strokeWidth="0.6" />
      <ellipse cx="100" cy="100" rx="55" ry="30" stroke="#F5EBD6" strokeWidth="0.6" />
      <ellipse cx="100" cy="100" rx="55" ry="10" stroke="#F5EBD6" strokeWidth="0.6" />
      {/* Crosshairs */}
      <line x1="45" y1="100" x2="155" y2="100" stroke="#F5EBD6" strokeWidth="0.6" />
      <line x1="100" y1="30" x2="100" y2="170" stroke="#F5EBD6" strokeWidth="0.6" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col" style={{ paddingTop: "48px" }}>
      {/* Top annotation strip */}
      <div
        className="flex items-center justify-between px-6 md:px-10 py-3"
        style={{ borderBottom: "0.5px solid #1F1D1A" }}
      >
        <span className="label">ПОМІЖ РЯДКІВ ™</span>
        <span className="label">(01) — НЕ ПРОСТО НЕТВОРК.</span>
      </div>

      {/* 3-column grid */}
      <div className="flex flex-1">
        {/* Left rail */}
        <div
          className="hidden md:flex items-center justify-center flex-shrink-0"
          style={{ width: "60px", borderRight: "0.5px solid #1F1D1A" }}
        >
          <span
            className="text-vertical label"
            style={{ color: "#7A7468", letterSpacing: "0.14em" }}
          >
            [REBELS AT WORK]
          </span>
        </div>

        {/* Main content */}
        <div className="flex-1 flex flex-col justify-center px-6 md:px-12 py-12 md:py-16">
          {/* Two-column split: headline + SVG */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Headline column */}
            <div>
              <div
                className="font-medium leading-none"
                style={{
                  fontSize: "clamp(72px, 11vw, 100px)",
                  letterSpacing: "-0.025em",
                  lineHeight: "0.92",
                }}
              >
                <div style={{ color: "#F5EBD6" }}>Поміж</div>
                <div>
                  <span style={{ color: "#D63B30" }}>рядків</span>
                  <span style={{ color: "#F5EBD6" }}>.</span>
                </div>
              </div>

              {/* Sub-label */}
              <div className="mt-6 mb-8">
                <p
                  className="label mb-1"
                  style={{ color: "#7A7468" }}
                >
                  {EVENT_CITY} · {EVENT_DATE}
                </p>
                <p
                  style={{
                    color: "#BDB5A3",
                    fontSize: "15px",
                    lineHeight: "1.65",
                    maxWidth: "480px",
                  }}
                >
                  Вечір, де AI підбирає тобі співрозмовника точніше, ніж твоя інтуїція. 60
                  підприємців, 3 кола нетворку, 1 спікер, який залишиться в нотатках надовго.
                </p>
              </div>

              {/* CTA buttons */}
              <div className="flex flex-wrap gap-3">
                <a
                  href={GOOGLE_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  style={{ backgroundColor: "#F5EBD6", color: "#000000", border: "none" }}
                >
                  Готовий грати? →
                </a>
                <a href="#program" className="btn btn-outline">
                  Програма
                </a>
              </div>
            </div>

            {/* SVG illustration column */}
            <div
              className="flex items-center justify-center"
              style={{ minHeight: "240px", maxHeight: "380px" }}
            >
              <div className="w-full" style={{ maxWidth: "280px" }}>
                <WireframeHead />
              </div>
            </div>
          </div>
        </div>

        {/* Right rail */}
        <div
          className="hidden md:flex items-center justify-center flex-shrink-0"
          style={{ width: "60px", borderLeft: "0.5px solid #1F1D1A" }}
        >
          <span
            className="text-vertical label"
            style={{ color: "#7A7468", letterSpacing: "0.14em" }}
          >
            //AI MATCHING
          </span>
        </div>
      </div>

      {/* Bottom annotation */}
      <div
        className="flex items-center justify-between px-6 md:px-10 py-3"
        style={{ borderTop: "0.5px solid #1F1D1A" }}
      >
        <span className="label" style={{ color: "#7A7468" }}>
          офлайн-семінар + нетворкінг для підприємців і експертів
        </span>
        <span className="label" style={{ color: "#7A7468" }}>
          ~60 учасників
        </span>
      </div>
    </section>
  );
}
