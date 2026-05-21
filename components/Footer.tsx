import { INSTAGRAM_URL, EMAIL, EVENT_CITY } from "@/lib/config";

export default function Footer() {
  return (
    <footer style={{ borderTop: "0.5px solid #1F1D1A" }}>
      {/* Big wordmark row */}
      <div
        className="px-6 md:px-10 py-10 md:py-14 flex flex-col md:flex-row items-start md:items-end justify-between gap-4"
        style={{ borderBottom: "0.5px solid #1F1D1A" }}
      >
        <div
          className="font-medium leading-none"
          style={{
            fontSize: "clamp(32px, 7vw, 72px)",
            letterSpacing: "-0.025em",
            color: "#F5EBD6",
          }}
        >
          ПОМІЖ РЯДКІВ ™
        </div>
        <div className="flex flex-col items-start md:items-end gap-1">
          <span style={{ fontSize: "13px", color: "#BDB5A3" }}>
            {EVENT_CITY} · Літо 2026
          </span>
          <span style={{ fontSize: "11px", color: "#7A7468", letterSpacing: "0.06em" }}>
            офлайн-семінар + нетворкінг
          </span>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="px-6 md:px-10 py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-6">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-cream"
            style={{ fontSize: "12px", color: "#7A7468", letterSpacing: "0.04em" }}
          >
            {/* Instagram inline SVG */}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              style={{ flexShrink: 0 }}
            >
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            Instagram
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="transition-colors hover:text-cream"
            style={{ fontSize: "12px", color: "#7A7468", letterSpacing: "0.04em" }}
          >
            {EMAIL}
          </a>
        </div>

        <span className="label" style={{ color: "#7A7468" }}>
          // 2026
        </span>
      </div>
    </footer>
  );
}
