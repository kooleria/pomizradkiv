export default function About() {
  return (
    <section
      id="about"
      className="relative"
      style={{ borderBottom: "0.5px solid #1F1D1A" }}
    >
      {/* Section annotation */}
      <div
        className="px-6 md:px-10 py-3 flex items-center justify-between"
        style={{ borderBottom: "0.5px solid #1F1D1A" }}
      >
        <span className="label">[поміж рядків — це...]</span>
        <span className="label" style={{ color: "#7A7468" }}>//ПРО ЗАХІД</span>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
        {/* Left: big stacked label */}
        <div
          className="px-8 md:px-12 py-14 md:py-20 flex flex-col justify-center"
          style={{ borderRight: "0.5px solid #1F1D1A" }}
        >
          <div
            className="font-medium"
            style={{
              fontSize: "clamp(56px, 8vw, 88px)",
              letterSpacing: "-0.025em",
              lineHeight: "0.9",
              color: "#F5EBD6",
            }}
          >
            <div>ЩО</div>
            <div>ЦЕ</div>
          </div>
          <div
            className="mt-6"
            style={{
              fontSize: "clamp(56px, 8vw, 88px)",
              letterSpacing: "-0.025em",
              lineHeight: "0.9",
              color: "#1F1D1A",
              WebkitTextStroke: "0.5px #BDB5A3",
            }}
          >
            <div>ТАКЕ</div>
          </div>
        </div>

        {/* Right: body text */}
        <div className="px-8 md:px-12 py-14 md:py-20 flex flex-col justify-center">
          <p
            style={{
              fontSize: "15px",
              lineHeight: "1.7",
              color: "#F5EBD6",
              marginBottom: "20px",
            }}
          >
            Це не звичайний нетворкінг, де всі стоять із бокалом і не знають, з чого почати.
          </p>
          <p
            style={{
              fontSize: "15px",
              lineHeight: "1.7",
              color: "#BDB5A3",
              marginBottom: "20px",
            }}
          >
            AI зчитує твою реєстраційну форму і підбирає тобі 3 найкращі знайомства за вечір —
            за цілями, інтересами та запитом. Геймифікація через пазл-механіку: на вході
            отримуєш шматочок пазла і шукаєш свою пару.
          </p>
          <p
            style={{
              fontSize: "15px",
              lineHeight: "1.7",
              color: "#BDB5A3",
              marginBottom: "20px",
            }}
          >
            3 кола розмов з різною емоцією. Один спікер, один воркшоп. А потім — вечеря, яка
            закінчується вечіркою.
          </p>

          {/* Horizontal rule + annotation */}
          <div
            style={{ borderTop: "0.5px solid #1F1D1A", paddingTop: "20px", marginTop: "4px" }}
          >
            <span className="label">// формат, якого ще не було в Києві</span>
          </div>
        </div>
      </div>
    </section>
  );
}
