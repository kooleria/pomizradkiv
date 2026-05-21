import { GOOGLE_FORM_URL } from "@/lib/config";

type Tier = {
  slug: string;
  label: string;
  timing: string;
  price: string;
  features: string[];
  isFeatured?: boolean;
  badge?: string;
  btnLabel: string;
  btnStyle: "red" | "outline";
};

const tiers: Tier[] = [
  {
    slug: "early",
    label: "Early bird",
    timing: "до 10 червня · за заповнену форму",
    price: "₴ TBA",
    features: [
      "Участь у всіх трьох колах нетворку",
      "AI-матчинг і рекомендації",
      "Welcome drink",
      "Місце в зоні closing party",
    ],
    isFeatured: true,
    badge: "//ACTIVE NOW",
    btnLabel: "Взяти early bird →",
    btnStyle: "red",
  },
  {
    slug: "standard",
    label: "Standard",
    timing: "з 11 червня",
    price: "₴ TBA",
    features: [
      "Участь у всіх трьох колах нетворку",
      "AI-матчинг і рекомендації",
      "Welcome drink",
      "Місце в зоні closing party",
    ],
    btnLabel: "Взяти →",
    btnStyle: "outline",
  },
  {
    slug: "last",
    label: "Last call",
    timing: "за тиждень до івенту",
    price: "₴ TBA",
    features: [
      "Участь у всіх трьох колах нетворку",
      "AI-матчинг і рекомендації",
      "Welcome drink",
      "Місце в зоні closing party",
    ],
    btnLabel: "Взяти →",
    btnStyle: "outline",
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      style={{ borderBottom: "0.5px solid #1F1D1A" }}
    >
      {/* Section header */}
      <div
        className="px-6 md:px-10 py-3 flex items-center justify-between"
        style={{ borderBottom: "0.5px solid #1F1D1A" }}
      >
        <span className="label">//ЦІНИ</span>
        <span className="label" style={{ color: "#7A7468" }}>3 тарифи</span>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-3">
        {tiers.map((tier, i) => (
          <div
            key={tier.slug}
            className="flex flex-col p-6 md:p-8"
            style={{
              borderRight: i < tiers.length - 1 ? "0.5px solid #1F1D1A" : "none",
              borderBottom: "0.5px solid #1F1D1A",
              position: "relative",
            }}
          >
            {/* Badge */}
            {tier.badge && (
              <div className="mb-4">
                <span
                  style={{
                    fontSize: "10px",
                    letterSpacing: "0.1em",
                    color: "#D63B30",
                    fontWeight: 400,
                  }}
                >
                  {tier.badge}
                </span>
              </div>
            )}

            {/* Label */}
            <h3
              className="font-medium mb-1"
              style={{
                fontSize: "18px",
                letterSpacing: "-0.01em",
                color: "#F5EBD6",
              }}
            >
              {tier.label}
            </h3>

            {/* Timing */}
            <p
              className="mb-6"
              style={{ fontSize: "12px", color: "#7A7468", lineHeight: "1.4" }}
            >
              {tier.timing}
            </p>

            {/* Price */}
            <div
              className="mb-6"
              style={{
                fontSize: "clamp(28px, 3vw, 40px)",
                letterSpacing: "-0.02em",
                color: tier.isFeatured ? "#D63B30" : "#F5EBD6",
                fontWeight: 500,
                lineHeight: "1",
              }}
            >
              {tier.price}
            </div>

            {/* Features */}
            <ul className="flex flex-col gap-2 mb-8 flex-1">
              {tier.features.map((f, fi) => (
                <li
                  key={fi}
                  className="flex items-start gap-2"
                  style={{ fontSize: "13px", color: "#BDB5A3", lineHeight: "1.55" }}
                >
                  <span style={{ color: "#7A7468", flexShrink: 0 }}>—</span>
                  {f}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn ${tier.btnStyle === "red" ? "btn-red" : "btn-outline"} w-full justify-center`}
            >
              {tier.btnLabel}
            </a>
          </div>
        ))}
      </div>

      {/* Extra row: + запис лекції */}
      <div
        className="px-6 md:px-10 py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        style={{ borderBottom: "0.5px solid #1F1D1A" }}
      >
        <div className="flex flex-col gap-1">
          <span className="label">+ запис лекції</span>
          <span style={{ fontSize: "13px", color: "#BDB5A3" }}>
            Окремий тариф — тільки відео виступу спікера, без участі у нетворку
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span style={{ fontSize: "20px", color: "#F5EBD6", fontWeight: 500, letterSpacing: "-0.01em" }}>
            ₴ TBA
          </span>
          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            style={{ padding: "8px 18px", fontSize: "11px" }}
          >
            Отримати запис →
          </a>
        </div>
      </div>
    </section>
  );
}
