import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useContent } from "../content/ContentContext";
import { clamp01, onScroll, reduceMotion } from "../lib/scroll";
import { waLink } from "../lib/whatsapp";
import Logo from "./Logo";
import { Icon } from "./SvgDefs";

export default function Footer() {
  const { settings, services } = useContent().content;
  const wordRef = useRef(null);

  // A palavra "Ideal" sobe levemente quando o rodapé entra na tela.
  useEffect(() => {
    if (reduceMotion) return;
    return onScroll((y, vh) => {
      const el = wordRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      if (top < vh) el.style.setProperty("--fp", clamp01((vh - top) / (vh * 0.5)).toFixed(3));
    });
  }, []);

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Logo light label="Ideal — início" />
          <p>Levamos saúde e conforto para o seu lar. Higienização de estofados, tapetes e cortinas em Patrocínio (MG) e região.</p>
          <div className="footer-social">
            {settings.instagram && (
              <a href={settings.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Icon name="insta" />
              </a>
            )}
            <a href={waLink(settings.whatsapp, "Olá!")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <Icon name="chat" />
            </a>
          </div>
        </div>

        <nav className="footer-col" aria-label="Serviços">
          <h4>Serviços</h4>
          {services.map((s) => (
            <Link key={s.slug} to={`/servicos/${s.slug}`}>{s.name}</Link>
          ))}
        </nav>

        <nav className="footer-col" aria-label="Empresa">
          <h4>Empresa</h4>
          <Link to="/sobre">Quem somos</Link>
          <Link to="/#como-funciona">Como funciona</Link>
          <Link to="/#clientes">Clientes</Link>
          <Link to="/#dicas">Dicas de limpeza</Link>
        </nav>

        <div className="footer-col">
          <h4>Contato</h4>
          <p><Icon name="phone" />{settings.phoneDisplay}</p>
          <p><Icon name="pin" />{settings.address}</p>
          {settings.hours && <p><Icon name="clock" />{settings.hours}</p>}
        </div>
      </div>

      <div className="footer-word" ref={wordRef} aria-hidden="true">Ideal</div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Ideal Higienização de Estofados</p>
        <a href="#topo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
          Voltar ao topo ↑
        </a>
      </div>
    </footer>
  );
}
