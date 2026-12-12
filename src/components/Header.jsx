import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useContent } from "../content/ContentContext";
import { onScroll } from "../lib/scroll";
import { waLink } from "../lib/whatsapp";
import Logo from "./Logo";

export default function Header() {
  const { content } = useContent();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const lastY = useRef(0);

  // Fecha o menu ao navegar
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Some ao rolar para baixo, volta ao rolar para cima; linha de progresso de leitura.
  useEffect(
    () =>
      onScroll((y, vh) => {
        const el = headerRef.current;
        if (!el) return;
        const menuOpen = document.documentElement.classList.contains("menu-open");
        el.classList.toggle("is-scrolled", y > 10);
        if (!menuOpen && y > vh * 0.6 && y > lastY.current + 2) el.classList.add("is-hidden");
        if (y < lastY.current - 2 || y <= vh * 0.6) el.classList.remove("is-hidden");
        const max = document.documentElement.scrollHeight - vh;
        el.style.setProperty("--progress", max > 0 ? (y / max).toFixed(4) : 0);
        lastY.current = y;
      }),
    []
  );

  const close = () => setOpen(false);

  return (
    <header className="site-header" id="topo" ref={headerRef}>
      <div className="header-inner">
        <Logo />
        <nav className="nav" id="menu" aria-label="Principal">
          <div className="nav-item has-sub">
            <Link to="/#servicos" className="nav-link" onClick={close}>Serviços</Link>
            <div className="submenu">
              {content.services.map((s) => (
                <NavLink key={s.slug} to={`/servicos/${s.slug}`} onClick={close}>
                  <span>{s.number}</span>{s.name}
                </NavLink>
              ))}
            </div>
          </div>
          <Link to="/#como-funciona" className="nav-link" onClick={close}>Como funciona</Link>
          <Link to="/#clientes" className="nav-link" onClick={close}>Clientes</Link>
          <NavLink to="/sobre" className="nav-link" onClick={close}>Quem somos</NavLink>
          <Link to="/#dicas" className="nav-link" onClick={close}>Dicas</Link>
          <a href={waLink(content.settings.whatsapp)} className="btn nav-cta" target="_blank" rel="noopener noreferrer">
            Pedir orçamento
          </a>
        </nav>
        <a href="#contato" className="btn header-cta">Orçamento</a>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span />
        </button>
      </div>
      <span className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
