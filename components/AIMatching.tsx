function PuzzleSVG() {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      style={{ opacity: 0.8 }}
    >
      {/* Left puzzle piece */}
      <rect x="20" y="60" width="70" height="70" stroke="#F5EBD6" strokeWidth="0.6" />
      {/* Tab on right side of left piece */}
      <path
        d="M90 85 C90 85 100 85 100 95 C100 105 90 105 90 105"
        stroke="#F5EBD6"
        strokeWidth="0.6"
      />
      {/* Notch on bottom of left piece */}
      <path
        d="M45 130 C45 130 45 140 55 140 C65 140 65 130 65 130"
        stroke="#F5EBD6"
        strokeWidth="0.6"
      />

      {/* Right puzzle piece */}
      <rect x="110" y="60" width="70" height="70" stroke="#F5EBD6" strokeWidth="0.6" />
      {/* Tab on left side of right piece (fits into left's right notch) */}
      <path
        d="M110 85 C110 85 100 85 100 95 C100 105 110 105 110 105"
        stroke="#F5EBD6"
        strokeWidth="0.6"
      />
      {/* Notch on top of right piece */}
      <path
        d="M135 60 C135 60 135 50 145 50 C155 50 155 60 155 60"
        stroke="#F5EBD6"
        strokeWidth="0.6"
      />

      {/* Dotted grid background */}
      {[40, 60, 80, 100, 120, 140, 160].map((x) =>
        [40, 60, 80, 100, 120, 140, 160].map((y) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="0.8" fill="#1F1D1A" />
        ))
      )}

      {/* Orbit rings */}
      <ellipse cx="100" cy="95" rx="65" ry="45" stroke="#1F1D1A" strokeWidth="0.6" strokeDasharray="2 4" />
      <ellipse cx="100" cy="95" rx="85" ry="60" stroke="#1F1D1A" strokeWidth="0.6" strokeDasharray="2 4" />
    </svg>
  );
}

export default function AIMatching() {
  return (
    <section
      id="ai-matching"
      style={{ borderBottom: "0.5px solid #1F1D1A" }}
    >
      {/* Section header */}
      <div
        className="px-6 md:px-10 py-3 flex items-center justify-between"
        style={{ borderBottom: "0.5px solid #1F1D1A" }}
      >
        <span className="label">//AI MATCHING</span>
        <span className="label" style={{ color: "#7A7468" }}>[не стій — іди]</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
        {/* Left: SVG */}
        <div
          className="flex items-center justify-center px-12 py-16"
          style={{ borderRight: "0.5px solid #1F1D1A", minHeight: "320px" }}
        >
          <div style={{ width: "220px", height: "220px" }}>
            <PuzzleSVG />
          </div>
        </div>

        {/* Right: content */}
        <div className="px-8 md:px-12 py-14 md:py-20 flex flex-col justify-center">
          <div
            className="font-medium mb-8"
            style={{
              fontSize: "clamp(32px, 5vw, 52px)",
              letterSpacing: "-0.02em",
              lineHeight: "1.0",
              color: "#F5EBD6",
            }}
          >
            <div>AI підбирає</div>
            <div>тобі</div>
            <div style={{ color: "#D63B30" }}>людину.</div>
          </div>

          <p
            style={{
              fontSize: "14px",
              lineHeight: "1.7",
              color: "#BDB5A3",
              marginBottom: "16px",
            }}
          >
            Заповнюєш форму при реєстрації: хто ти, що будуєш, який запит привів тебе
            сюди сьогодні.
          </p>
          <p
            style={{
              fontSize: "14px",
              lineHeight: "1.7",
              color: "#BDB5A3",
              marginBottom: "16px",
            }}
          >
            AI аналізує відповіді всіх учасників і готує тобі персональний список:
            «ось три людини, з якими тобі варто поговорити сьогодні» — з коротким
            поясненням, чому.
          </p>
          <p
            style={{
              fontSize: "14px",
              lineHeight: "1.7",
              color: "#BDB5A3",
            }}
          >
            Це не нетворк «стій-і-знайомся-сам». Ти знаєш, до кого йти, ще до того,
            як починається перший круг.
          </p>

          <div
            style={{
              borderTop: "0.5px solid #1F1D1A",
              paddingTop: "20px",
              marginTop: "24px",
            }}
          >
            <span className="label">// персональний підбір · не рандомний</span>
          </div>
        </div>
      </div>
    </section>
  );
}
