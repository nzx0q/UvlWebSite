import { useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Github,
  Menu,
  X
} from "lucide-react";
import { motion, useReducedMotion, useScroll } from "motion/react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

const navigation = [
  { href: "#about", label: "Обо мне" },
  { href: "#focus", label: "В фокусе" },
  { href: "#links", label: "Ссылки" }
];

function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: reducedMotion ? 0 : 0.78,
        delay: reducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      {children}
    </motion.div>
  );
}

function HeroArtwork() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="hero-visual" aria-label="Абстрактная красно-чёрная графика">
      <div className="visual-grid" />
      <div className="visual-topline">
        <span>FIG. 001 — DIGITAL FORM</span>
        <span>NZ / 00X</span>
      </div>
      <motion.div
        className="orbit orbit--outer"
        animate={{ rotate: reducedMotion ? -24 : 336 }}
        transition={{ duration: 34, ease: "linear", repeat: Infinity }}
      />
      <motion.div
        className="orbit orbit--inner"
        animate={{ rotate: reducedMotion ? 28 : -332 }}
        transition={{ duration: 27, ease: "linear", repeat: Infinity }}
      />
      <div className="orb-core">
        <div className="orb-highlight" />
        <div className="orb-shadow" />
      </div>
      <motion.span
        className="orbit-point orbit-point--one"
        animate={reducedMotion ? {} : { scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="orbit-point orbit-point--two"
        animate={reducedMotion ? {} : { y: [0, -9, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="visual-cross visual-cross--left">+</div>
      <div className="visual-cross visual-cross--right">+</div>
      <div className="visual-bottomline">
        <span>FORM FOLLOWS FEELING</span>
        <span className="visual-coordinate">55° 45' N / 37° 37' E</span>
      </div>
      <span className="visual-index">N.</span>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  async function copyHandle() {
    try {
      await navigator.clipboard.writeText("@nzx0q");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="site-shell">
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="nzx0q — наверх">
          <span className="brand-mark">n<span>.</span></span>
          <span className="brand-name">nzx0q</span>
        </a>

        <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Основная навигация">
          {navigation.map((item, index) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              <span className="nav-number">0{index + 1}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-link" href="https://github.com/nzx0q" target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={15} strokeWidth={1.8} />
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-topline mono">
            <span><i className="status-dot" /> PERSONAL SPACE / 2026</span>
            <span>INDEPENDENT BY DESIGN</span>
          </div>

          <div className="hero-grid">
            <div className="hero-copy">
              <motion.p
                className="eyebrow mono"
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.65, delay: 0.12 }}
              >
                <span className="eyebrow-line" />
                DIGITAL IDENTITY — DRAFT 001
              </motion.p>

              <motion.h1
                className="hero-title"
                initial={reducedMotion ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <span>LESS</span>
                <span className="title-red">NOISE<span className="title-period">.</span></span>
                <span className="title-outline">MORE YOU.</span>
              </motion.h1>

              <motion.p
                className="hero-description"
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.7, delay: 0.46 }}
              >
                Я <strong>nzx0q</strong>. Это мой угол интернета — место для идей,
                проектов и всего, что хочется оставить после себя.
              </motion.p>

              <motion.div
                className="hero-actions"
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.7, delay: 0.58 }}
              >
                <a className="button button-dark" href="#about">
                  Смотреть профиль <ArrowDownRight size={17} />
                </a>
                <a className="text-link" href="https://github.com/nzx0q" target="_blank" rel="noreferrer">
                  <Github size={17} /> GitHub
                </a>
              </motion.div>
            </div>

            <motion.div
              className="artwork-wrap"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.94, rotate: 1.5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: reducedMotion ? 0 : 1.1, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <HeroArtwork />
              <span className="artwork-caption mono">AN EXERCISE IN CONTRAST — 001</span>
            </motion.div>
          </div>

          <div className="hero-footer mono">
            <span>SCROLL TO EXPLORE</span>
            <a className="scroll-cue" href="#about" aria-label="Прокрутить к разделу обо мне">
              <ArrowDown size={17} />
            </a>
            <span>01 — 04 / PERSONAL ARCHIVE</span>
          </div>
        </section>

        <div className="marquee-strip" aria-label="Личное пространство, идеи, проекты, эксперименты">
          <div className="marquee-track mono" aria-hidden="true">
            {Array.from({ length: 4 }, (_, index) => (
              <span key={index}>IDEAS <b>✳</b> PROJECTS <b>✳</b> PERSONAL SPACE <b>✳</b> EXPERIMENTS <b>✳</b></span>
            ))}
          </div>
        </div>

        <section className="section about-section" id="about">
          <div className="section-inner">
            <div className="section-kicker mono">
              <span>01 / THE PERSON</span>
              <span>ABOUT — 001</span>
            </div>

            <div className="about-layout">
              <Reveal className="about-heading">
                <p className="eyebrow mono"><span className="eyebrow-line" /> A LITTLE CONTEXT</p>
                <h2>Сначала — <span>человек.</span><br />Потом всё остальное.</h2>
              </Reveal>

              <Reveal className="about-copy" delay={0.12}>
                <p className="about-lead">
                  Хорошая страница начинается не с эффектов, а с личности.
                </p>
                <p>
                  Этот блок пока демонстрационный. Здесь появится твоя история:
                  чем ты увлекаешься, что создаёшь, какие идеи двигают тебя вперёд
                  и что стоит знать о тебе за пределами ника.
                </p>
                <div className="profile-note">
                  <span className="note-symbol">✳</span>
                  <div>
                    <span className="mono note-label">PROFILE STATUS</span>
                    <strong>В ПРОЦЕССЕ</strong>
                    <span className="note-description">Текст и факты можно заменить в следующей версии.</span>
                  </div>
                  <span className="note-number mono">DRAFT / 01</span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section focus-section" id="focus">
          <div className="section-inner">
            <div className="section-kicker mono">
              <span>02 / THE DIRECTION</span>
              <span>PLACEHOLDERS — REPLACE LATER</span>
            </div>

            <Reveal className="focus-heading">
              <div>
                <p className="eyebrow mono"><span className="eyebrow-line" /> WHAT DEFINES THE SPACE</p>
                <h2>Что будет <span>здесь.</span></h2>
              </div>
              <p className="focus-intro">
                Три смысловых блока будущего профиля. Сейчас это структура макета,
                а не утверждения о твоих занятиях.
              </p>
            </Reveal>

            <div className="focus-grid">
              <Reveal className="focus-card" delay={0}>
                <div className="card-topline mono"><span>01 / ABOUT</span><span>+</span></div>
                <div className="card-symbol card-symbol--ring"><span /></div>
                <div>
                  <h3>Моя история</h3>
                  <p>Коротко о тебе, твоём характере, интересах и взглядах.</p>
                </div>
                <span className="card-index mono">01</span>
              </Reveal>

              <Reveal className="focus-card" delay={0.1}>
                <div className="card-topline mono"><span>02 / WORK</span><span>+</span></div>
                <div className="card-symbol card-symbol--square"><span /></div>
                <div>
                  <h3>Мои проекты</h3>
                  <p>Работы, эксперименты и вещи, которыми хочется поделиться.</p>
                </div>
                <span className="card-index mono">02</span>
              </Reveal>

              <Reveal className="focus-card" delay={0.2}>
                <div className="card-topline mono"><span>03 / LINKS</span><span>+</span></div>
                <div className="card-symbol card-symbol--cross">✳</div>
                <div>
                  <h3>Мои площадки</h3>
                  <p>Социальные сети, контакты и другие точки присутствия.</p>
                </div>
                <span className="card-index mono">03</span>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section links-section" id="links">
          <div className="section-inner">
            <div className="section-kicker mono">
              <span>03 / FIND ME</span>
              <span>ELSEWHERE ON THE INTERNET</span>
            </div>

            <div className="links-layout">
              <Reveal className="links-heading">
                <p className="eyebrow mono"><span className="eyebrow-line" /> OPEN CHANNELS</p>
                <h2>Остаёмся <span>на связи.</span></h2>
                <p>Пока здесь только GitHub. Остальные ссылки добавим, когда определимся с площадками.</p>
              </Reveal>

              <Reveal className="social-list" delay={0.12}>
                <a className="social-link" href="https://github.com/nzx0q" target="_blank" rel="noreferrer">
                  <span className="social-icon"><Github size={22} /></span>
                  <span className="social-copy">
                    <span className="mono social-label">CODE / PROJECTS</span>
                    <strong>GitHub <span>@nzx0q</span></strong>
                  </span>
                  <ArrowUpRight className="social-arrow" size={22} />
                </a>
                <button className="copy-link" type="button" onClick={copyHandle}>
                  <span className="social-icon"><span className="at-sign">@</span></span>
                  <span className="social-copy">
                    <span className="mono social-label">HANDLE / COPY</span>
                    <strong>{copied ? "Скопировано" : "Скопировать @nzx0q"}</strong>
                  </span>
                  {copied ? <Check className="social-arrow copied" size={21} /> : <ArrowDownRight className="social-arrow" size={21} />}
                </button>
                <div className="social-placeholder">
                  <span className="mono">MORE LINKS</span>
                  <span>Другие площадки появятся здесь позже.</span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="closing-section">
          <div className="closing-orbit" aria-hidden="true" />
          <div className="closing-content">
            <p className="eyebrow mono"><span className="eyebrow-line" /> END OF THE FIRST DRAFT</p>
            <h2>THE STORY<br /><span>IS YOURS.</span></h2>
            <p>Это только начало. Наполним страницу твоим настоящим содержанием.</p>
            <a className="button button-light" href="https://github.com/nzx0q" target="_blank" rel="noreferrer">
              Найти меня на GitHub <ArrowUpRight size={17} />
            </a>
          </div>
          <span className="closing-mark mono">NZX0Q®</span>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">n<span>.</span></span>
          <span className="brand-name">nzx0q</span>
        </a>
        <span className="mono footer-note">PERSONAL SPACE / 2026</span>
        <a className="footer-top mono" href="#top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;