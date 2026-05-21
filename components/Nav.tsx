"use client";

import { GOOGLE_FORM_URL } from "@/lib/config";

export default function Nav() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 h-12"
      style={{ backgroundColor: "rgba(0,0,0,0.92)", borderBottom: "0.5px solid #1F1D1A" }}
    >
      {/* Left marker */}
      <span className="label hidden md:block">/01</span>

      {/* Center wordmark */}
      <div className="flex items-center gap-4 md:gap-8">
        <span
          className="text-cream font-medium tracking-widest uppercase"
          style={{ fontSize: "11px", letterSpacing: "0.18em" }}
        >
          Поміж рядків
        </span>
        <span className="label hidden md:inline">™ KYIV · 07.26</span>
      </div>

      {/* Right links + CTA */}
      <div className="flex items-center gap-4 md:gap-6">
        <a
          href="#program"
          className="label hidden md:inline transition-colors hover:text-cream"
          style={{ color: "#7A7468" }}
        >
          Програма
        </a>
        <a
          href="#faq"
          className="label hidden md:inline transition-colors hover:text-cream"
          style={{ color: "#7A7468" }}
        >
          FAQ
        </a>
        <a
          href={GOOGLE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-red"
          style={{ padding: "7px 16px", fontSize: "11px", letterSpacing: "0.06em" }}
        >
          Реєстрація →
        </a>
      </div>
    </nav>
  );
}
