type Host = {
  initials: string;
  name: string;
  description: string;
};

const hosts: Host[] = [
  {
    initials: "АА",
    name: "Аня",
    description:
      "Підприємець, фасилітатор, людина, яка перетворює кімнату незнайомців на спільноту за один вечір. Займається тим, що допомагає бізнесам і людям розмовляти одне з одним.",
  },
  {
    initials: "НК",
    name: "Настя",
    description:
      "Маркетолог, стратег, co-founder. Будує проєкти, де контент і живі зустрічі перетинаються. Вважає, що найкращі ділові партнерства починаються з випадкової розмови.",
  },
];

export default function Hosts() {
  return (
    <section
      id="hosts"
      style={{ borderBottom: "0.5px solid #1F1D1A" }}
    >
      {/* Section header */}
      <div
        className="px-6 md:px-10 py-3 flex items-center justify-between"
        style={{ borderBottom: "0.5px solid #1F1D1A" }}
      >
        <span className="label">//ВЕДУЧІ + ВАЙБ</span>
        <span className="label" style={{ color: "#7A7468" }}>[поміж рядків ™]</span>
      </div>

      {/* Intro line */}
      <div
        className="px-8 md:px-12 py-8 md:py-10"
        style={{ borderBottom: "0.5px solid #1F1D1A" }}
      >
        <p
          className="font-medium"
          style={{
            fontSize: "clamp(18px, 2.5vw, 28px)",
            letterSpacing: "-0.01em",
            color: "#F5EBD6",
            lineHeight: "1.3",
          }}
        >
          Аня + Настя ведуть.{" "}
          <span style={{ color: "#7A7468" }}>Макс відповідає за магію.</span>
        </p>
      </div>

      {/* Host cards */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {hosts.map((host, i) => (
          <div
            key={i}
            className="px-8 md:px-12 py-10 md:py-12 flex flex-col gap-5"
            style={{
              borderRight: i === 0 ? "0.5px solid #1F1D1A" : "none",
            }}
          >
            {/* Initials circle — text only, no image */}
            <div
              className="flex items-center justify-center flex-shrink-0 self-start"
              style={{
                width: "52px",
                height: "52px",
                border: "0.5px solid #BDB5A3",
                borderRadius: "50%",
              }}
            >
              <span
                style={{
                  fontSize: "13px",
                  letterSpacing: "0.06em",
                  color: "#BDB5A3",
                  fontWeight: 500,
                }}
              >
                {host.initials}
              </span>
            </div>

            <div>
              <h3
                className="font-medium mb-3"
                style={{
                  fontSize: "20px",
                  letterSpacing: "-0.01em",
                  color: "#F5EBD6",
                  lineHeight: "1.2",
                }}
              >
                {host.name}
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  lineHeight: "1.7",
                  color: "#BDB5A3",
                }}
              >
                {host.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
