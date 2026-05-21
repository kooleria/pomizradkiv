import { GOOGLE_FORM_URL } from "@/lib/config";

export default function StatBand() {
  return (
    <section style={{ borderBottom: "0.5px solid #1F1D1A" }}>
      <div className="grid grid-cols-1 md:grid-cols-3">
        {/* [01] FORMAT */}
        <div
          className="px-8 md:px-12 py-10 flex flex-col gap-2"
          style={{ borderBottom: "0.5px solid #1F1D1A" }}
        >
          <span className="label" style={{ color: "#7A7468" }}>[01] FORMAT</span>
          <span
            className="font-medium"
            style={{
              fontSize: "clamp(40px, 5vw, 64px)",
              letterSpacing: "-0.02em",
              lineHeight: "1",
              color: "#F5EBD6",
            }}
          >
            ~60
          </span>
          <span style={{ fontSize: "13px", color: "#BDB5A3", lineHeight: "1.55" }}>
            тих, хто прийшов не випадково
          </span>
        </div>

        {/* [02] МЕХАНІКА */}
        <div
          className="px-8 md:px-12 py-10 flex flex-col gap-2"
          style={{
            borderLeft: "0.5px solid #1F1D1A",
            borderRight: "0.5px solid #1F1D1A",
            borderBottom: "0.5px solid #1F1D1A",
          }}
        >
          <span className="label" style={{ color: "#7A7468" }}>[02] МЕХАНІКА</span>
          <span
            className="font-medium"
            style={{
              fontSize: "clamp(40px, 5vw, 64px)",
              letterSpacing: "-0.02em",
              lineHeight: "1",
              color: "#F5EBD6",
            }}
          >
            3 кола
          </span>
          <span style={{ fontSize: "13px", color: "#BDB5A3", lineHeight: "1.55" }}>
            пазл, спікер, воркшоп
          </span>
        </div>

        {/* [03] EARLY BIRD — red tile */}
        <div
          className="px-8 md:px-12 py-10 flex flex-col gap-2"
          style={{ backgroundColor: "#D63B30", borderBottom: "0.5px solid #1F1D1A" }}
        >
          <span
            className="label"
            style={{ color: "rgba(0,0,0,0.55)", letterSpacing: "0.12em" }}
          >
            [03] EARLY BIRD
          </span>
          <span
            className="font-medium"
            style={{
              fontSize: "clamp(40px, 5vw, 64px)",
              letterSpacing: "-0.02em",
              lineHeight: "1",
              color: "#000000",
            }}
          >
            –25%
          </span>
          <span style={{ fontSize: "13px", color: "rgba(0,0,0,0.7)", lineHeight: "1.55" }}>
            за заповнену форму
          </span>
          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center"
            style={{
              fontSize: "11px",
              letterSpacing: "0.06em",
              color: "#000000",
              textDecoration: "underline",
              textUnderlineOffset: "3px",
            }}
          >
            Заповнити форму →
          </a>
        </div>
      </div>
    </section>
  );
}
