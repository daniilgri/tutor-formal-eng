import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import photo from "../imports/photo_2026-04-26_13-01-18.jpg";

const NAV_LINKS = [
  { id: "about", label: "Обо мне" },
  { id: "services", label: "Услуги" },
  { id: "education", label: "Образование" },
  { id: "reviews", label: "Отзывы" },
];

const SERVICES = [
  {
    emoji: "🇬🇧",
    title: "Разговорный английский",
    description:
      "Научу тебя свободно говорить с нуля или прокачаю текущий уровень — без страха и зажимов. Начнёшь говорить уже с первых занятий!",
    price: "45 BYN / ~15 USD / ~1350 RUB",
  },
  {
    emoji: "📚",
    title: "Школьный английский",
    description:
      "Помогу подтянуть школьную программу, объясню сложное простым языком и выведу на хорошие оценки. Учёба может быть понятной и даже интересной!",
    price: "45 BYN / ~15 USD / ~1350 RUB",
  },
  {
    emoji: "💼",
    title: "Бизнес-английский",
    description:
      "Помогу тебе выйти на новый уровень в карьере: подготовка к собеседованиям, работа с профессиональной лексикой и уверенное общение. Для тех, кто хочет больше зарабатывать и расти в профессии.",
    price: "50 BYN / ~17 USD / ~1500 RUB",
  },
  {
    emoji: "🎓",
    title: "Подготовка к ЦЭ/экзаменам",
    description:
      "Подготовлю к централизованному тестированию и экзаменам без стресса и зубрёжки. Чёткая система и результат.",
    price: "45 BYN / ~15 USD / ~1350 RUB",
  },
  {
    emoji: "🌎",
    title: "Другие языки",
    description:
      "🇪🇸 Испанский с нуля · 🇮🇹 Итальянский с нуля. Для тех, кто хочет путешествовать, открыть для себя Европу или просто учить язык «для души».",
    price: "Уточняйте у меня",
  },
];

const REVIEWS = [
  {
    name: "Алина, 17 лет",
    text: "Готовилась к ЦЭ с Катей полгода. Сдала на 89 баллов! Объясняет так, что всё сразу понятно, и никакого давления. Спасибо огромное!",
    emoji: "🎓",
  },
  {
    name: "Марина, 32 года",
    text: "Брала разговорный курс перед поездкой в Лондон. Уже на третьем занятии поняла, что говорить — не страшно. Катя — лучший учитель!",
    emoji: "✈️",
  },
  {
    name: "Дима, 25 лет",
    text: "Прокачал бизнес-английский для собеседования в международную компанию. Прошёл! Катя помогла и с лексикой, и с уверенностью в себе.",
    emoji: "💼",
  },
  {
    name: "Света, мама 8-летней Насти",
    text: "Дочка теперь с удовольствием учит английский. Уроки у Кати — это игра, а не скучная зубрёжка. Очень рекомендую!",
    emoji: "⭐",
  },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function App() {
  const [activeSection, setActiveSection] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = NAV_LINKS.map((l) => document.getElementById(l.id));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i];
        if (el && el.getBoundingClientRect().top <= 100) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="min-h-screen w-full"
      style={{
        fontFamily: "'Nunito', sans-serif",
        background: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      {/* NAV */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: "background 0.3s, box-shadow 0.3s",
          background: scrolled ? "rgba(253,248,240,0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(10px)" : "none",
          boxShadow: scrolled ? "0 1px 20px rgba(30,27,24,0.08)" : "none",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              fontSize: "1.25rem",
              color: "var(--accent)",
              background: "none",
              border: "none",
              cursor: "pointer",
              letterSpacing: "0.02em",
            }}
          >
            Hot English 🍌
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Nunito', sans-serif",
                  fontWeight: activeSection === link.id ? 700 : 500,
                  color:
                    activeSection === link.id
                      ? "var(--accent)"
                      : "var(--foreground)",
                  borderBottom:
                    activeSection === link.id
                      ? "2px solid var(--accent)"
                      : "2px solid transparent",
                  paddingBottom: "2px",
                  transition: "all 0.2s",
                }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Mobile burger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "none", border: "none", cursor: "pointer" }}
            aria-label="Меню"
          >
            <span
              style={{
                display: "block",
                width: 24,
                height: 2,
                background: "var(--foreground)",
                transition: "transform 0.2s",
                transform: menuOpen ? "rotate(45deg) translateY(7px)" : "none",
              }}
            />
            <span
              style={{
                display: "block",
                width: 24,
                height: 2,
                background: "var(--foreground)",
                opacity: menuOpen ? 0 : 1,
                transition: "opacity 0.2s",
              }}
            />
            <span
              style={{
                display: "block",
                width: 24,
                height: 2,
                background: "var(--foreground)",
                transition: "transform 0.2s",
                transform: menuOpen
                  ? "rotate(-45deg) translateY(-7px)"
                  : "none",
              }}
            />
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            style={{
              background: "rgba(253,248,240,0.98)",
              borderTop: "1px solid var(--border)",
              padding: "1rem 1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  scrollTo(link.id);
                  setMenuOpen(false);
                }}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Nunito', sans-serif",
                  fontWeight: 600,
                  fontSize: "1.1rem",
                  color:
                    activeSection === link.id
                      ? "var(--accent)"
                      : "var(--foreground)",
                  textAlign: "left",
                  padding: "0.5rem 0",
                }}
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        style={{
          minHeight: "100vh",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          alignItems: "center",
          padding: "6rem 2rem 4rem",
          maxWidth: "1200px",
          margin: "0 auto",
          gap: "3rem",
        }}
        className="hero-grid"
      >
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div
            style={{
              display: "inline-block",
              background: "var(--accent)",
              color: "#fff",
              borderRadius: "2rem",
              padding: "0.3rem 1rem",
              fontWeight: 700,
              fontSize: "0.85rem",
              marginBottom: "1.25rem",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            🔥 Преподаватель английского
          </div>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 800,
              lineHeight: 1.15,
              marginBottom: "1.25rem",
              color: "var(--foreground)",
            }}
          >
            Говори на английском{" "}
            <span style={{ color: "var(--accent)", fontStyle: "italic" }}>
              уверенно
            </span>{" "}
            и без страха
          </h1>
          <p
            style={{
              fontSize: "1.15rem",
              lineHeight: 1.7,
              color: "var(--muted-foreground)",
              marginBottom: "2rem",
              maxWidth: "480px",
            }}
          >
            Привет! Я Катя — и я превращу английский из страшного предмета в
            твой инструмент для путешествий, карьеры и жизни 😊
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <button
              onClick={() => scrollTo("services")}
              style={{
                background: "var(--accent)",
                color: "#fff",
                border: "none",
                borderRadius: "2rem",
                padding: "0.85rem 2rem",
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 700,
                fontSize: "1rem",
                cursor: "pointer",
                transition: "opacity 0.2s, transform 0.2s",
                boxShadow: "0 4px 20px rgba(201,137,10,0.3)",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.opacity = "0.88")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.opacity = "1")
              }
            >
              Смотреть услуги
            </button>
            <button
              onClick={() => scrollTo("about")}
              style={{
                background: "transparent",
                color: "var(--foreground)",
                border: "2px solid var(--border)",
                borderRadius: "2rem",
                padding: "0.85rem 2rem",
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 700,
                fontSize: "1rem",
                cursor: "pointer",
                transition: "border-color 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.borderColor =
                  "var(--accent)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLButtonElement).style.borderColor =
                  "var(--border)")
              }
            >
              Обо мне
            </button>
          </div>

          <div
            style={{
              display: "flex",
              gap: "2rem",
              marginTop: "2.5rem",
              flexWrap: "wrap",
            }}
          >
            {[
              { num: "7+", label: "лет опыта" },
              { num: "200+", label: "учеников" },
              { num: "3", label: "языка" },
            ].map((s) => (
              <div key={s.label}>
                <div
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "2rem",
                    fontWeight: 700,
                    color: "var(--accent)",
                    lineHeight: 1,
                  }}
                >
                  {s.num}
                </div>
                <div
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--muted-foreground)",
                    fontWeight: 600,
                    marginTop: "0.25rem",
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          style={{ display: "flex", justifyContent: "center" }}
        >
          <div
            style={{
              position: "relative",
              width: "min(420px, 100%)",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: "-12px",
                borderRadius: "2.5rem",
                background:
                  "linear-gradient(135deg, var(--accent) 0%, #8b4513 100%)",
                opacity: 0.18,
                zIndex: 0,
              }}
            />
            <ImageWithFallback
              src={photo}
              alt="Катя — преподаватель английского языка"
              style={{
                width: "100%",
                borderRadius: "2rem",
                objectFit: "cover",
                aspectRatio: "3/4",
                position: "relative",
                zIndex: 1,
                boxShadow: "0 20px 60px rgba(30,27,24,0.2)",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "-1.5rem",
                left: "50%",
                transform: "translateX(-50%)",
                background: "var(--primary)",
                color: "#fdf8f0",
                borderRadius: "2rem",
                padding: "0.6rem 1.5rem",
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 700,
                fontSize: "0.9rem",
                whiteSpace: "nowrap",
                zIndex: 2,
                boxShadow: "0 4px 20px rgba(30,42,30,0.25)",
              }}
            >
              ✏️ Practice Makes Perfect
            </div>
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        style={{
          padding: "6rem 2rem",
          background: "var(--primary)",
          color: "#fdf8f0",
        }}
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p
              style={{
                color: "var(--accent)",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                fontSize: "0.85rem",
                marginBottom: "1rem",
              }}
            >
              Обо мне
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                lineHeight: 1.2,
                marginBottom: "2rem",
                color: "#fdf8f0",
              }}
            >
              Привет! Скорее всего, ты знаешь меня из{" "}
              <span style={{ color: "var(--accent)" }}>TikTok</span> 😄
            </h2>
            <div
              style={{
                fontSize: "1.15rem",
                lineHeight: 1.8,
                color: "rgba(253,248,240,0.85)",
                display: "flex",
                flexDirection: "column",
                gap: "1.25rem",
              }}
            >
              <p>
                Я Катя, и я помогу тебе наконец-то заговорить на английском
                уверенно и без страха. Мы будем учить язык под твои цели и в
                комфортном темпе.
              </p>
              <p>
                Со мной тебе точно не будет скучно — мой{" "}
                <span
                  style={{
                    color: "var(--accent)",
                    fontWeight: 700,
                    fontStyle: "italic",
                  }}
                >
                  «hot English»
                </span>{" "}
                и необычные форматы занятий сделают процесс обучения лёгким и
                увлекательным. Готовься, тебя ждёт что-то интересное 😉
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "1.5rem",
                marginTop: "3rem",
              }}
            >
              {[
                { emoji: "🎲", text: "Много играем" },
                { emoji: "🎧", text: "Аудирование" },
                { emoji: "🗣️", text: "Говорим с первого урока" },
                { emoji: "🎥", text: "Видео и живые ситуации" },
              ].map((item) => (
                <div
                  key={item.text}
                  style={{
                    background: "rgba(253,248,240,0.08)",
                    borderRadius: "1rem",
                    padding: "1.25rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    border: "1px solid rgba(253,248,240,0.1)",
                  }}
                >
                  <span style={{ fontSize: "1.75rem" }}>{item.emoji}</span>
                  <span style={{ fontWeight: 600, color: "#fdf8f0" }}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "6rem 2rem" }}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ marginBottom: "3.5rem" }}
          >
            <p
              style={{
                color: "var(--accent)",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                fontSize: "0.85rem",
                marginBottom: "0.75rem",
              }}
            >
              Услуги
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                lineHeight: 1.2,
                color: "var(--foreground)",
              }}
            >
              Что я предлагаю
            </h2>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {SERVICES.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                style={{
                  background: "var(--card)",
                  borderRadius: "1.5rem",
                  padding: "2rem",
                  border: "1px solid var(--border)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",
                  transition: "box-shadow 0.2s, transform 0.2s",
                  cursor: "default",
                }}
                whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(30,27,24,0.1)" }}
              >
                <span style={{ fontSize: "2.5rem" }}>{s.emoji}</span>
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "var(--foreground)",
                  }}
                >
                  {s.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.95rem",
                    lineHeight: 1.7,
                    color: "var(--muted-foreground)",
                    flex: 1,
                  }}
                >
                  {s.description}
                </p>
                <div
                  style={{
                    marginTop: "0.5rem",
                    background: "var(--secondary)",
                    borderRadius: "0.75rem",
                    padding: "0.6rem 1rem",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    color: "var(--accent)",
                  }}
                >
                  💰 {s.price}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bonus banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              marginTop: "2.5rem",
              background: "linear-gradient(135deg, var(--accent) 0%, #8b5e0c 100%)",
              borderRadius: "1.5rem",
              padding: "2rem 2.5rem",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              gap: "1.5rem",
              flexWrap: "wrap",
            }}
          >
            <span style={{ fontSize: "3rem" }}>💥</span>
            <div>
              <div
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.35rem",
                  fontWeight: 700,
                  marginBottom: "0.4rem",
                }}
              >
                Бонус: скидка 10%
              </div>
              <div style={{ fontSize: "1rem", opacity: 0.9, lineHeight: 1.6 }}>
                При покупке пакета из 4 занятий (любая услуга) — скидка 10% на
                каждое занятие
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* EDUCATION */}
      <section
        id="education"
        style={{
          padding: "6rem 2rem",
          background: "var(--secondary)",
        }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ marginBottom: "3.5rem" }}
          >
            <p
              style={{
                color: "var(--accent)",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                fontSize: "0.85rem",
                marginBottom: "0.75rem",
              }}
            >
              Образование
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                lineHeight: 1.2,
                color: "var(--foreground)",
              }}
            >
              Почему мне можно доверять
            </h2>
          </motion.div>

          <div
            style={{
              display: "grid",
              gap: "1.5rem",
            }}
          >
            {[
              {
                emoji: "🎓",
                title: "МГЛУ, 2023",
                desc: "Окончила Минский государственный лингвистический университет по специальности лингвист-преподаватель трёх иностранных языков: английский 🇬🇧 · итальянский 🇮🇹 · испанский 🇪🇸. Специализация — риторика.",
              },
              {
                emoji: "🏫",
                title: "Практика в школе",
                desc: "Работала в средней школе №157 (г. Минск), где получила вторую квалификационную категорию.",
              },
              {
                emoji: "📈",
                title: "Повышение квалификации",
                desc: "Прошла дополнительное обучение в Pandi School, освоила современные методики преподавания — коммуникативные и игровые форматы.",
              },
              {
                emoji: "💬",
                title: "7+ лет преподавания",
                desc: "Начала преподавать ещё во время учёбы. Английский, итальянский, испанский. Разговорный язык, подготовка к ЦЭ, английский для работы.",
              },
              {
                emoji: "🏆",
                title: "Результаты учеников",
                desc: "Призовые места на областных и республиканских конкурсах · успешные экзамены · работа мечты · переезд за границу · свободная речь «для себя»",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                style={{
                  background: "var(--card)",
                  borderRadius: "1.25rem",
                  padding: "1.75rem 2rem",
                  display: "flex",
                  gap: "1.5rem",
                  alignItems: "flex-start",
                  border: "1px solid var(--border)",
                }}
              >
                <span
                  style={{
                    fontSize: "2rem",
                    flexShrink: 0,
                    marginTop: "0.15rem",
                  }}
                >
                  {item.emoji}
                </span>
                <div>
                  <h3
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "1.1rem",
                      fontWeight: 700,
                      color: "var(--foreground)",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.95rem",
                      lineHeight: 1.7,
                      color: "var(--muted-foreground)",
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              marginTop: "2.5rem",
              background: "var(--primary)",
              borderRadius: "1.5rem",
              padding: "2rem 2.5rem",
              color: "#fdf8f0",
              textAlign: "center",
            }}
          >
            <p
              style={{
                fontSize: "1.15rem",
                lineHeight: 1.7,
                opacity: 0.9,
                fontStyle: "italic",
              }}
            >
              ✨ Я постоянно развиваюсь, пробую новые форматы, веду блог и
              снимаю TikTok — потому что язык это не скучная обязанность, а
              инструмент для роста, целей и общения. И у тебя тоже получится
              🙂
            </p>
          </motion.div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" style={{ padding: "6rem 2rem" }}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ marginBottom: "3.5rem" }}
          >
            <p
              style={{
                color: "var(--accent)",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                fontSize: "0.85rem",
                marginBottom: "0.75rem",
              }}
            >
              Отзывы
            </p>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                lineHeight: 1.2,
                color: "var(--foreground)",
              }}
            >
              Что говорят ученики
            </h2>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {REVIEWS.map((r, i) => (
              <motion.div
                key={r.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                style={{
                  background: "var(--card)",
                  borderRadius: "1.5rem",
                  padding: "2rem",
                  border: "1px solid var(--border)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                }}
              >
                <span style={{ fontSize: "2rem" }}>{r.emoji}</span>
                <p
                  style={{
                    fontSize: "0.98rem",
                    lineHeight: 1.75,
                    color: "var(--muted-foreground)",
                    fontStyle: "italic",
                    flex: 1,
                  }}
                >
                  «{r.text}»
                </p>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    color: "var(--foreground)",
                    borderTop: "1px solid var(--border)",
                    paddingTop: "0.75rem",
                  }}
                >
                  — {r.name}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / FOOTER */}
      <footer
        style={{
          background: "var(--primary)",
          color: "#fdf8f0",
          padding: "5rem 2rem 3rem",
        }}
      >
        <div
          className="max-w-4xl mx-auto"
          style={{ textAlign: "center" }}
        >
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              fontWeight: 700,
              marginBottom: "1rem",
              color: "#fdf8f0",
            }}
          >
            Готова начать? Пиши! 🙌
          </h2>
          <p
            style={{
              fontSize: "1.05rem",
              opacity: 0.8,
              marginBottom: "3rem",
              lineHeight: 1.7,
            }}
          >
            Первое занятие — знакомство. Мы определим твой уровень, цели и
            составим план. Без страха, без стресса.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1rem",
              justifyContent: "center",
              marginBottom: "3rem",
            }}
          >
            <a
              href="https://t.me/hotenglish_katya"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                background: "rgba(253,248,240,0.1)",
                border: "1px solid rgba(253,248,240,0.2)",
                borderRadius: "2rem",
                padding: "0.8rem 1.6rem",
                color: "#fdf8f0",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "0.95rem",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.background =
                  "rgba(201,137,10,0.3)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.background =
                  "rgba(253,248,240,0.1)")
              }
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z"/>
              </svg>
              Telegram
            </a>

            <a
              href="tel:+375291234567"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                background: "rgba(253,248,240,0.1)",
                border: "1px solid rgba(253,248,240,0.2)",
                borderRadius: "2rem",
                padding: "0.8rem 1.6rem",
                color: "#fdf8f0",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "0.95rem",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.background =
                  "rgba(201,137,10,0.3)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.background =
                  "rgba(253,248,240,0.1)")
              }
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.29 6.29l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              +375 (XX) XXX-XX-XX
            </a>

            <a
              href="https://instagram.com/hotenglish_katya"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                background: "rgba(253,248,240,0.1)",
                border: "1px solid rgba(253,248,240,0.2)",
                borderRadius: "2rem",
                padding: "0.8rem 1.6rem",
                color: "#fdf8f0",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "0.95rem",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.background =
                  "rgba(201,137,10,0.3)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.background =
                  "rgba(253,248,240,0.1)")
              }
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
              </svg>
              Instagram
            </a>

            <a
              href="https://tiktok.com/@hotenglish_katya"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                background: "rgba(253,248,240,0.1)",
                border: "1px solid rgba(253,248,240,0.2)",
                borderRadius: "2rem",
                padding: "0.8rem 1.6rem",
                color: "#fdf8f0",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "0.95rem",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.background =
                  "rgba(201,137,10,0.3)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.background =
                  "rgba(253,248,240,0.1)")
              }
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.28 6.28 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.22 8.22 0 0 0 4.82 1.56V6.82a4.85 4.85 0 0 1-1.05-.13z"/>
              </svg>
              TikTok
            </a>
          </div>

          <div
            style={{
              borderTop: "1px solid rgba(253,248,240,0.12)",
              paddingTop: "2rem",
              opacity: 0.5,
              fontSize: "0.85rem",
            }}
          >
            © 2026 Катя · Преподаватель английского языка · Минск
          </div>
        </div>
      </footer>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            padding-top: 5rem !important;
            text-align: center;
          }
          .hero-grid > div:first-child > div:last-child {
            justify-content: center;
          }
        }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(30,27,24,0.2); border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(30,27,24,0.4); }
      `}</style>
    </div>
  );
}
