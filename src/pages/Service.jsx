import { Link, useParams } from "react-router-dom";
import Compare from "../components/Compare";
import Cta from "../components/Cta";
import Media from "../components/Media";
import Reveal from "../components/Reveal";
import ServiceCard from "../components/ServiceCard";
import { HexRing, Icon } from "../components/SvgDefs";
import { useContent } from "../content/ContentContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useParallax } from "../hooks/useParallax";
import { waLink } from "../lib/whatsapp";
import NotFound from "./NotFound";

export default function Service() {
  const { slug } = useParams();
  const { content, status } = useContent();
  const parallax = useParallax();
  const service = content.services.find((s) => s.slug === slug);
  useDocumentTitle(service ? `Higienização de ${service.name} — Ideal` : null);

  if (!service) return status === "loading" ? <div style={{ minHeight: "100vh" }} /> : <NotFound />;

  const name = service.name.toLowerCase();
  const message = `Olá! Gostaria de um orçamento para higienização de ${name}.`;
  const others = content.services.filter((s) => s.slug !== slug);
  const hasPair = Boolean(service.beforeImage && service.afterImage);

  return (
    <>
      <section className="svc-hero">
        <nav className="crumbs" aria-label="Você está em">
          <Link to="/">Início</Link><span>/</span><Link to="/#servicos">Serviços</Link><span>/</span><b>{service.name}</b>
        </nav>
        <div className="svc-hero-copy">
          <p className="svc-eyebrow">{service.number} — Serviço</p>
          <h1 className="svc-title">Higienização de <em>{name}</em></h1>
          <p className="svc-lead">{service.lead}</p>
          <div className="svc-actions">
            <a href={waLink(content.settings.whatsapp, message)} className="btn btn-big" target="_blank" rel="noopener noreferrer">
              <Icon name="chat" />Orçamento de {name}
            </a>
            <a href="#como-fazemos" className="link-arrow">Como fazemos <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="svc-hero-visual" ref={parallax}>
          <HexRing />
          <Media className="hex svc-hero-hex" src={service.image} alt={`${service.name} higienizados`} label={`Foto: ${name}`} width={900} eager />
          <span className="tag svc-hero-tag">{service.name}</span>
        </div>
      </section>

      <section className="svc-types-section">
        <Reveal as="h2" className="title">O que <em>higienizamos</em></Reveal>
        <ul className="svc-types">
          {service.types.map((t, i) => (
            <Reveal as="li" key={t.title} className="svc-type" delay={i * 0.08}>
              <span className="hex svc-type-icon"><svg><use href="#icon-check" /></svg></span>
              <h3>{t.title}</h3>
              <p>{t.description}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="svc-benefits">
        <Reveal className="svc-benefits-box" variant="scale">
          <h2>O que muda <em>na sua casa</em></h2>
          <ul>
            {service.benefits.map((b, i) => (
              <Reveal as="li" key={b} delay={i * 0.1}><Icon name="check" />{b}</Reveal>
            ))}
          </ul>
        </Reveal>
      </section>

      {hasPair ? (
        <section className="svc-compare-section">
          <Reveal as="h2" className="title">Antes e <em>depois</em></Reveal>
          <Reveal as="p" className="section-sub">Arraste o ponto verde para comparar.</Reveal>
          <Reveal>
            <Compare className="svc-compare" before={service.beforeImage} after={service.afterImage} resetKey={slug} zoom={service.compareZoom} focus={service.compareFocus} />
          </Reveal>
        </section>
      ) : service.resultImage ? (
        <section className="svc-compare-section">
          <Reveal as="h2" className="title">Resultado <em>real</em></Reveal>
          <Reveal as="figure" className="svc-result" variant="scale">
            <Media src={service.resultImage} alt={service.resultCaption || `Resultado da higienização de ${name}`} width={900}>
              <span className={`compare-chip compare-chip-${service.resultReversed ? "after" : "before"}`} style={{ left: 12, right: "auto" }}>{service.resultReversed ? "Depois" : "Antes"}</span>
              <span className={`compare-chip compare-chip-${service.resultReversed ? "before" : "after"}`} style={{ right: 12, left: "auto" }}>{service.resultReversed ? "Antes" : "Depois"}</span>
              <span className="svc-result-split" aria-hidden="true" />
            </Media>
            {service.resultCaption && <figcaption>{service.resultCaption}</figcaption>}
          </Reveal>
        </section>
      ) : null}

      <section className="svc-steps-section" id="como-fazemos">
        <Reveal as="h2" className="title">Como <em>fazemos</em></Reveal>
        <ol className="svc-steps">
          {content.settings.processSteps.map((step, i) => (
            <Reveal as="li" key={step.title} className="svc-step" delay={i * 0.1}>
              <span className="hex svc-step-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="faq">
        <Reveal as="h2" className="title">Dúvidas <em>frequentes</em></Reveal>
        <div className="faq-list">
          {service.faq.map((f) => (
            <Reveal as="details" key={f.question} className="faq-item">
              <summary>{f.question}<span aria-hidden="true" /></summary>
              <p>{f.answer}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {others.length > 0 && (
        <section className="svc-others">
          <Reveal as="h2" className="title">Outros <em>serviços</em></Reveal>
          <div className="services services-2">
            {others.map((s, i) => <ServiceCard key={s.slug} service={s} delay={i * 0.1} showDescription={false} />)}
          </div>
        </section>
      )}

      <Cta message={message} />
    </>
  );
}
