import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Compare from "../components/Compare";
import Counter from "../components/Counter";
import Cta from "../components/Cta";
import Media from "../components/Media";
import Reveal from "../components/Reveal";
import ServiceCard from "../components/ServiceCard";
import { HexRing, Icon } from "../components/SvgDefs";
import { useContent } from "../content/ContentContext";
import { useParallax } from "../hooks/useParallax";
import { clamp01, onScroll, reduceMotion } from "../lib/scroll";

/* ---------- 1. Hero ---------- */
function Hero({ image }) {
  const parallax = useParallax();
  return (
    <section className="hero">
      <div className="hero-visual" ref={parallax}>
        <HexRing />
        <Media className="hero-hex hex" src={image} alt="Técnico da Ideal higienizando uma cadeira estofada" label="Foto: equipe Ideal" width={900} eager />
      </div>
      <h1 className="hero-title">Levamos <em>saúde e conforto</em> para o seu lar.</h1>
      <a href="#contato" className="btn hero-btn">Orçamento</a>
      <a href="#como-funciona" className="scroll-hint" aria-label="Rolar para ver como funciona"><span /></a>
    </section>
  );
}

/* ---------- 2. Selos ---------- */
const SEALS = ["Sem ácaros e fungos", "Fim do mau cheiro", "Orçamento grátis"];
function Seals() {
  return (
    <section className="seals">
      <Reveal as="h2" className="caps-title">Seu estofado <em>limpo, seco</em> e cheiroso.</Reveal>
      <ul className="seal-list">
        {SEALS.map((label, i) => (
          <Reveal as="li" key={label} className="seal" delay={0.05 + i * 0.1}>
            <span className="seal-box">
              <span className="hex seal-icon"><svg><use href="#icon-check" /></svg></span>
            </span>
            <span className="seal-label">{label}</span>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* ---------- 3. Higienizamos ---------- */
function Services({ services }) {
  return (
    <section className="services-section" id="servicos">
      <Reveal as="h2" className="title"><em>Higienizamos</em></Reveal>
      <Reveal as="p" className="section-sub">Em Patrocínio (MG) e região: higienização contra ácaros, fungos, mofo e mau cheiro.</Reveal>
      <div className="services">
        {services.map((s, i) => <ServiceCard key={s.slug} service={s} delay={i * 0.1} />)}
        <Reveal as="a" href="#contato" className="service service-more" delay={services.length * 0.1}>
          <span className="hex service-more-icon" aria-hidden="true">+</span>
          <p>Também limpamos vidros. Pergunte pelo que precisar</p>
          <span className="service-more-link">Consultar <span aria-hidden="true">→</span></span>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Storytelling: do sujo ao impecável ---------- */
function Story({ steps }) {
  const sectionRef = useRef(null);
  const stepsRef = useRef(null);
  const [active, setActive] = useState(0);

  // Progresso da revelação conforme os passos passam pelo meio da tela.
  useEffect(() => {
    const section = sectionRef.current;
    if (reduceMotion) {
      section.style.setProperty("--p", 1);
      return;
    }
    return onScroll((y, vh) => {
      const r = section.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const s = stepsRef.current.getBoundingClientRect();
      const p = clamp01((vh * 0.55 - s.top) / (s.height - vh * 0.1));
      section.style.setProperty("--p", p.toFixed(4));
    });
  }, []);

  // Passo ativo: no celular o visual fixo ocupa o topo, então a zona fica mais abaixo.
  useEffect(() => {
    const items = stepsRef.current.querySelectorAll(".story-step");
    const mobile = window.matchMedia("(max-width: 899px)").matches;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.index))),
      { rootMargin: mobile ? "-62% 0px -30% 0px" : "-45% 0px -45% 0px" }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [steps.length]);

  return (
    <section className="story" id="como-funciona" ref={sectionRef}>
      <Reveal as="h2" className="title">Do sujo ao <em>impecável</em></Reveal>
      <div className="story-grid">
        <div className="story-sticky">
          <div className="story-visual">
            {/* Uma foto por passo: a do passo ativo entra com uma "varrida" da esquerda para a direita. */}
            <div className="hex story-hex">
              {steps.map((step, i) => (
                <Media
                  key={step.title}
                  className={`story-shot${i <= active ? " is-shown" : ""}${i === active ? " is-active" : ""}`}
                  src={step.image}
                  alt={i === active ? step.title : ""}
                  label={`Foto: ${step.title.toLowerCase()}`}
                  width={900}
                />
              ))}
              <span key={active} className="story-sweep" aria-hidden="true" />
              <span className="story-caption">{steps[active]?.title}</span>
            </div>
            <div className="story-meter">
              <span className="story-count">
                <b>{String(active + 1).padStart(2, "0")}</b> / {String(steps.length).padStart(2, "0")}
              </span>
              <span className="story-bar"><i /></span>
            </div>
          </div>
        </div>
        <ol className="story-steps" ref={stepsRef}>
          {steps.map((step, i) => (
            <li key={step.title} className={`story-step${i === active ? " is-active" : ""}`} data-index={i}>
              <span className="story-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 4. Nossos clientes ---------- */
function Clients({ testimonials }) {
  const [index, setIndex] = useState(0);
  const [changing, setChanging] = useState(false);
  const t = testimonials[index] || testimonials[0];

  const go = (step) => {
    setChanging(true);
    setTimeout(() => {
      setIndex((i) => (i + step + testimonials.length) % testimonials.length);
      setChanging(false);
    }, 250);
  };

  return (
    <section className="clients" id="clientes">
      <Reveal as="h2" className="title">Nossos clientes</Reveal>
      <Reveal className={`clients-stage${changing ? " is-changing" : ""}`}>
        <Compare className="clients-photo" before={t.before} after={t.after} resetKey={index} zoom={t.compareZoom} focus={t.compareFocus} />
        <div className="clients-person">
          <p className="clients-name" data-field>{t.name}</p>
          {t.avatar ? (
            <Media key={t.avatar} className="clients-avatar" src={t.avatar} alt={`Foto de ${t.name}`} width={240} />
          ) : (
            <span className="clients-avatar clients-initial" aria-hidden="true">{t.name.charAt(0)}</span>
          )}
        </div>
        <blockquote className="clients-quote">
          <span className="quote-mark" aria-hidden="true">“</span>
          <p data-field>{t.quote}</p>
          {t.source && <cite className="clients-source">{t.source}</cite>}
        </blockquote>
      </Reveal>
      {testimonials.length > 1 && (
        <div className="clients-arrows">
          <button type="button" onClick={() => go(-1)} aria-label="Depoimento anterior">←</button>
          <button type="button" onClick={() => go(1)} aria-label="Próximo depoimento">→</button>
        </div>
      )}
    </section>
  );
}

/* ---------- 5. Quem somos ---------- */
function About({ about, settings }) {
  return (
    <section className="about" id="quem-somos">
      <Reveal as="h2" className="title">Quem Somos ?</Reveal>
      <div className="about-grid">
        <Reveal as="figure" className="about-photo">
          <Media src={settings.aboutImage} alt="Técnico uniformizado da Ideal lavando um tapete" label="Foto: equipe Ideal" width={1100} />
          <figcaption>Nossa equipe</figcaption>
        </Reveal>
        <Reveal className="about-card" delay={0.15}>
          <h3>Cuidamos do seu lar <em>como se fosse o nosso.</em></h3>
          <p>{about.summary}</p>
          <ul className="about-checks">
            {about.checks.map((c) => <li key={c}><Icon name="check" />{c}</li>)}
          </ul>
        </Reveal>
        <Reveal as="dl" className="about-stats">
          {settings.stats.map((s) => (
            <div key={s.label}>
              <Counter value={s.value} decimals={s.decimals} prefix={s.prefix} />
              <dd>{s.label}</dd>
            </div>
          ))}
        </Reveal>
        <div className="about-thumbs">
          {about.gallery.slice(0, 3).map((g, i) => (
            <Reveal as="figure" key={g.caption + i} delay={i * 0.1}>
              <Media src={g.image} alt={g.caption} width={400} />
              <figcaption>{g.caption}</figcaption>
            </Reveal>
          ))}
        </div>
      </div>
      <Link to="/sobre" className="more">Ler mais <span aria-hidden="true">→</span></Link>
    </section>
  );
}

/* ---------- 6. Dicas ---------- */
function Tips({ tips }) {
  return (
    <section className="tips-section" id="dicas">
      <Reveal as="h2" className="title">Dicas de Limpeza</Reveal>
      <div className="tips" tabIndex={0} aria-label="Dicas de limpeza (role para o lado)">
        {tips.map((tip, i) => (
          <Reveal as="article" key={tip.text} className="tip" delay={i * 0.1}>
            <Media src={tip.image} alt="" width={560} />
            <p>{tip.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const { settings, services, testimonials, tips, about } = useContent().content;
  return (
    <>
      <Hero image={settings.heroImage} />
      <Seals />
      <Services services={services} />
      <Story steps={settings.processSteps} />
      <Clients testimonials={testimonials} />
      <About about={about} settings={settings} />
      <Tips tips={tips} />
      <Cta />
    </>
  );
}
