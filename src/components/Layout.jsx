import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Fab from "./Fab";
import Footer from "./Footer";
import Header from "./Header";
import SvgDefs from "./SvgDefs";

// Rola para o topo ao trocar de página, ou até a âncora (/#clientes).
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }), 60);
    return () => clearTimeout(t);
  }, [pathname, hash]);
  return null;
}

export default function Layout() {
  return (
    <>
      <SvgDefs />
      <ScrollManager />
      <Header />
      <main className="page">
        <Outlet />
      </main>
      <Footer />
      <Fab />
    </>
  );
}
