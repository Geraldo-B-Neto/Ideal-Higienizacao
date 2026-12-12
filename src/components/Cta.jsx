import { Fragment } from "react";
import { useContent } from "../content/ContentContext";
import { waLink } from "../lib/whatsapp";
import Media from "./Media";
import Reveal from "./Reveal";
import { Icon } from "./SvgDefs";

const MARQUEE = ["Sofás", "Tapetes", "Cortinas", "Colchões", "Cadeiras", "Bancos de carro", "Couro", "Impermeabilização"];

function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((w, i) => (
          <Fragment key={i}>
            <span>{w}</span>
            <i className="hex" />
          </Fragment>
        ))}
      </div>
    </div>
  );
}

export default function Cta({ message = "Olá! Gostaria de um orçamento." }) {
  const { settings } = useContent().content;
  const phoneDigits = String(settings.whatsapp).replace(/\D/g, "");

  return (
    <section className="cta-band" id="contato">
      <Marquee />
      <div className="cta-wrap">
        <Reveal className="cta-box" variant="scale">
          <span className="cta-shape hex s1" aria-hidden="true" />
          <span className="cta-shape hex s2" aria-hidden="true" />
          <span className="cta-shape hex s3" aria-hidden="true" />

          <div className="cta-content">
            <p className="cta-eyebrow"><i className="hex" />Orçamento grátis · Patrocínio (MG) e região</p>
            <h2 className="cta-heading">Vamos limpar a <em>bagunça</em> juntos?</h2>
            <ol className="cta-steps">
              <li><span>1</span>Mande uma foto</li>
              <li><span>2</span>Receba o valor</li>
              <li><span>3</span>A gente agenda</li>
            </ol>
            <div className="cta-actions">
              <a href={waLink(settings.whatsapp, message)} className="btn btn-big" target="_blank" rel="noopener noreferrer">
                <Icon name="chat" />Faça um orçamento
              </a>
              <a href={`tel:+${phoneDigits}`} className="cta-phone">
                <Icon name="phone" />{settings.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="cta-visual">
            <Media className="hex cta-hex" src={settings.ctaImage} alt="Cadeiras estofadas limpas após a higienização" label="Foto: resultado" width={760} />
            <div className="cta-badge" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <defs>
                  <path id="badge-circle" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
                </defs>
                <text><textPath href="#badge-circle">orçamento grátis • patrocínio e região • </textPath></text>
              </svg>
              <span className="hex"><svg><use href="#icon-check" /></svg></span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
