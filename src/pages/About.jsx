import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Counter from "../components/Counter";
import Cta from "../components/Cta";
import Media from "../components/Media";
import Reveal from "../components/Reveal";
import { Icon } from "../components/SvgDefs";
import { useContent } from "../content/ContentContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { clamp01, onScroll, reduceMotion } from "../lib/scroll";

function Timeline({ items }) {
  const ref = useRef(null);

  // A linha verde se preenche conforme a rolagem.
  useEffect(() => {
    const el = ref.current;
    if (reduceMotion) {
      el.style.setProperty("--p", 1);
      return;
    }
    return onScroll((y, vh) => {
      const r = el.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) el.style.setProperty("--p", clamp01((vh * 0.6 - r.top) / r.height).toFixed(4));
    });
  }, []);

  return (
    <ol className="timeline" ref={ref}>
      <li className="tl-track" aria-hidden="true"><i /></li>
      {items.map((item, i) => (
        <Reveal as="li" key={item.title + i} className="tl-item">
          <span className="tl-dot hex" aria-hidden="true" />
          <span className="tl-year">{item.year}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}

export default function About() {
  const { about, settings, testimonials } = useContent().content;
  useDocumentTitle("Quem somos — Ideal Higienização de Estofados");
  const quote = testimonials[0];

  return (
    <>
      <section className="bio-hero">
        <nav className="crumbs" aria-label="Você está em">
          <Link to="/">Início</Link><span>/</span><b>Quem somos</b>
        </nav>
        <p className="svc-eyebrow">Quem somos</p>
        <h1 className="svc-title">Uma empresa local que <em>cuida de perto.</em></h1>
        <p className="svc-lead">{about.lead}</p>
        <Reveal as="figure" className="bio-photo" variant="scale">
          <Media src={settings.aboutImage} alt="Técnico uniformizado da Ideal lavando um tapete" label="Foto: equipe Ideal" width={1100} eager />
          <figcaption>Nossa equipe</figcaption>
        </Reveal>
      </section>

      <section className="timeline-section">
        <Reveal as="h2" className="title">Do orçamento <em>à entrega</em></Reveal>
        <Timeline items={about.timeline} />
      </section>

      <section className="bio-stats-section">
        <Reveal as="dl" className="bio-stats" variant="scale">
          {settings.stats.map((s) => (
            <div key={s.label}>
              <Counter value={s.value} decimals={s.decimals} prefix={s.prefix} />
              <dd>{s.label}</dd>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="values-section">
        <Reveal as="h2" className="title">No que <em>acreditamos</em></Reveal>
        <ul className="values">
          {about.values.map((v, i) => (
            <Reveal as="li" key={v.title} className="value" delay={i * 0.1}>
              <span className="hex value-icon"><Icon name="check" /></span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="bio-gallery-section">
        <Reveal as="h2" className="title">Por trás do <em>serviço</em></Reveal>
        <div className="bio-gallery">
          {about.gallery.slice(0, 4).map((g, i) => (
            <Reveal as="figure" key={g.caption + i} className={`g${i + 1}`} delay={i * 0.1}>
              <Media src={g.image} alt={g.caption} label={`Foto: ${g.caption.toLowerCase()}`} width={i === 0 ? 900 : 600} />
              <figcaption>{g.caption}</figcaption>
            </Reveal>
          ))}
        </div>
      </section>

      {quote && (
        <section className="bio-quote-section">
          <Reveal as="blockquote" className="bio-quote">
            <span className="quote-mark" aria-hidden="true">“</span>
            <p>{quote.quote}</p>
            <cite>{quote.name}, cliente</cite>
          </Reveal>
        </section>
      )}

      <Cta />
    </>
  );
}
