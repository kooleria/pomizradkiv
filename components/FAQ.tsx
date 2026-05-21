type FAQItem = {
  question: string;
  answer: string;
};

const items: FAQItem[] = [
  {
    question: "Що таке «Поміж рядків»?",
    answer:
      "Це офлайн-захід у Києві для solopreneurs, підприємців та експертів. Формат: нетворкінг із AI-матчингом, один спікер, один воркшоп, closing party. Ми не намагаємось зробити ще одну конференцію — ми намагаємось зробити вечір, після якого тобі є з ким поговорити.",
  },
  {
    question: "Як працює AI-матчинг?",
    answer:
      "При реєстрації ти заповнюєш форму: хто ти, над чим працюєш, що шукаєш. Алгоритм аналізує відповіді всіх учасників і перед початком вечора надсилає тобі список із 3 людей, з якими варто познайомитись — з коротким поясненням, чому. Не гарантуємо любов з першого погляду, але гарантуємо кращий старт, ніж «привіт, чим займаєшся?».",
  },
  {
    question: "Скільки буде людей?",
    answer:
      "~60. Це не випадкове число — це максимум, при якому формат ще працює. Менше людей — легше знайти потрібних. Ми свідомо не ростемо у великий захід.",
  },
  {
    question: "Що буде на закритті?",
    answer:
      "Closing party — найвільніша частина вечора. Музика, розмови без програми, можливість продовжити те, що почалось у попередніх колах. Хочеш іти — іди. Хочеш залишитись — залишайся.",
  },
  {
    question: "Чи буде запис?",
    answer:
      "Виступ спікера — так, у записі. Нетворкінг, воркшоп і closing party — ні. Частина магії в тому, що це існує лише тут і зараз.",
  },
  {
    question: "Що, якщо я інтроверт?",
    answer:
      "Ти потрапив за адресою. Пазл-механіка і AI-матчинг якраз для тих, кому складно «просто підійти й познайомитись». Ти не мусиш нікуди підходити сам — система підходить до тебе.",
  },
];

export default function FAQ() {
  return (
    <section
      id="faq"
      style={{ borderBottom: "0.5px solid #1F1D1A" }}
    >
      {/* Section header */}
      <div
        className="px-6 md:px-10 py-3 flex items-center justify-between"
        style={{ borderBottom: "0.5px solid #1F1D1A" }}
      >
        <span className="label">//FAQ</span>
        <span className="label" style={{ color: "#7A7468" }}>6 питань</span>
      </div>

      {/* Accordion items */}
      <div>
        {items.map((item, i) => (
          <details
            key={i}
            className="group"
            style={{ borderBottom: i < items.length - 1 ? "0.5px solid #1F1D1A" : "none" }}
          >
            <summary
              className="flex items-start justify-between gap-6 px-6 md:px-10 py-6 cursor-pointer"
              style={{ listStyle: "none" }}
            >
              <div className="flex items-start gap-4">
                <span
                  className="label flex-shrink-0 mt-0.5"
                  style={{ color: "#7A7468" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className="font-medium"
                  style={{
                    fontSize: "15px",
                    letterSpacing: "-0.005em",
                    color: "#F5EBD6",
                    lineHeight: "1.4",
                  }}
                >
                  {item.question}
                </span>
              </div>
              {/* Toggle indicator */}
              <div
                className="flex-shrink-0 mt-0.5"
                style={{
                  width: "16px",
                  height: "16px",
                  position: "relative",
                }}
                aria-hidden="true"
              >
                <span
                  style={{
                    display: "block",
                    position: "absolute",
                    top: "50%",
                    left: 0,
                    right: 0,
                    height: "0.5px",
                    backgroundColor: "#7A7468",
                    transform: "translateY(-50%)",
                  }}
                />
                <span
                  className="details-plus-v"
                  style={{
                    display: "block",
                    position: "absolute",
                    left: "50%",
                    top: 0,
                    bottom: 0,
                    width: "0.5px",
                    backgroundColor: "#7A7468",
                    transform: "translateX(-50%)",
                    transition: "opacity 0.2s",
                  }}
                />
              </div>
            </summary>

            <div
              className="px-6 md:px-10 pb-6"
              style={{ paddingLeft: "calc(24px + 20px + 16px)" }}
            >
              <p
                style={{
                  fontSize: "14px",
                  lineHeight: "1.7",
                  color: "#BDB5A3",
                  maxWidth: "680px",
                }}
              >
                {item.answer}
              </p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
