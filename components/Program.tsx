type ProgramItem = {
  index: string;
  time: string;
  title: string;
  description: string;
  isNetworking?: boolean;
  isClosing?: boolean;
};

const items: ProgramItem[] = [
  {
    index: "01",
    time: "30 хв",
    title: "Реєстрація + welcome drink",
    description: "Заходиш, отримуєш свій шматочок пазла, знайомишся з простором.",
  },
  {
    index: "02",
    time: "10 хв",
    title: "Вступ і інтрига",
    description: "Аня та Настя запускають вечір. З подарунком наприкінці.",
  },
  {
    index: "03",
    time: "НЕТВОРК #1",
    title: "Пазл-знайомство",
    description:
      "На вході тобі дають частину пазла — ти шукаєш свою пару по залу. Перше знайомство без сценарію.",
    isNetworking: true,
  },
  {
    index: "04",
    time: "30 хв",
    title: "Спікер (TBA)",
    description: "Один виступ, одна ідея, яка залишиться в нотатках надовго.",
  },
  {
    index: "05",
    time: "НЕТВОРК #2",
    title: "AI обирає тобі співрозмовника",
    description:
      "Алгоритм аналізує твою форму і призначає тобі зустріч. Не стій — іди знайомитись.",
    isNetworking: true,
  },
  {
    index: "06",
    time: "30 хв",
    title: "Воркшоп",
    description:
      "Формат уточнюється. Можливо, таро-розклад на бізнес — або щось ще дивніше.",
  },
  {
    index: "07",
    time: "НЕТВОРК #3",
    title: "Третє коло — найвідвертіше",
    description: "Коли всі вже познайомились, починаються справжні розмови.",
    isNetworking: true,
  },
  {
    index: "08",
    time: "CLOSING PARTY",
    title: "До ранку, якщо вийде",
    description: "Або близько до цього.",
    isClosing: true,
  },
];

export default function Program() {
  return (
    <section
      id="program"
      style={{ borderBottom: "0.5px solid #1F1D1A" }}
    >
      {/* Section header */}
      <div
        className="px-6 md:px-10 py-3 flex items-center justify-between"
        style={{ borderBottom: "0.5px solid #1F1D1A" }}
      >
        <span className="label">//ПРОГРАМА ВЕЧОРА</span>
        <span className="label" style={{ color: "#7A7468" }}>~4 год.</span>
      </div>

      {/* Timeline */}
      <div>
        {items.map((item, i) => (
          <div
            key={i}
            className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-0"
            style={{
              borderBottom: i < items.length - 1 ? "0.5px solid #1F1D1A" : "none",
              backgroundColor: item.isNetworking
                ? "rgba(214,59,48,0.04)"
                : "transparent",
            }}
          >
            {/* Left: index + time */}
            <div
              className="px-6 md:px-10 py-6 md:py-8 flex md:flex-col gap-2 md:gap-1 items-start md:justify-center"
              style={{ borderRight: "0.5px solid #1F1D1A" }}
            >
              <span
                className="label"
                style={{ color: item.isNetworking ? "#D63B30" : "#7A7468" }}
              >
                // {item.index}
              </span>
              <span
                style={{
                  fontSize: "11px",
                  letterSpacing: "0.08em",
                  color: item.isNetworking ? "#D63B30" : "#BDB5A3",
                  fontWeight: 400,
                }}
              >
                {item.time}
              </span>
            </div>

            {/* Right: content */}
            <div className="px-6 md:px-12 py-6 md:py-8 flex flex-col justify-center">
              <h3
                className="font-medium mb-2"
                style={{
                  fontSize: "clamp(16px, 2vw, 22px)",
                  letterSpacing: "-0.01em",
                  color: item.isClosing ? "#7A7468" : "#F5EBD6",
                  lineHeight: "1.2",
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  fontSize: "13px",
                  lineHeight: "1.65",
                  color: "#BDB5A3",
                }}
              >
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
