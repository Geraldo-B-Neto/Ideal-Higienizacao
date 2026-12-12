import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useContent } from "../content/ContentContext";
import { onScroll } from "../lib/scroll";
import { waLink } from "../lib/whatsapp";
import { Icon } from "./SvgDefs";

// Botão flutuante de WhatsApp: aparece depois do topo e some quando a CTA está na tela.
export default function Fab() {
  const { settings } = useContent().content;
  const { pathname } = useLocation();
  const ref = useRef(null);
  const ctaVisible = useRef(false);

  useEffect(() => {
    const cta = document.getElementById("contato");
    if (!cta) return;
    const io = new IntersectionObserver(([e]) => (ctaVisible.current = e.isIntersecting));
    io.observe(cta);
    return () => io.disconnect();
  }, [pathname]);

  useEffect(
    () =>
      onScroll((y, vh) => {
        const menuOpen = document.documentElement.classList.contains("menu-open");
        ref.current?.classList.toggle("is-shown", y > vh * 0.8 && !ctaVisible.current && !menuOpen);
      }),
    []
  );

  return (
    <a
      ref={ref}
      href={waLink(settings.whatsapp)}
      className="fab hex"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Orçamento pelo WhatsApp"
    >
      <Icon name="chat" />
    </a>
  );
}
