import { createContext, useContext, useEffect, useState } from "react";
import { fallbackContent } from "./fallback";
import { siteContentQuery } from "./queries";

const ContentContext = createContext({ content: fallbackContent, status: "fallback" });

const isEmpty = (v) => v === null || v === undefined || v === "" || (Array.isArray(v) && v.length === 0);

// Junta o que veio do Sanity com o conteúdo local, campo a campo:
// o que estiver vazio no Sanity continua com o valor local.
function merge(local, remote) {
  if (isEmpty(remote)) return local;
  if (Array.isArray(local) || Array.isArray(remote)) return remote;
  if (typeof local === "object" && local !== null && typeof remote === "object") {
    const out = { ...local };
    for (const key of Object.keys(remote)) out[key] = merge(local[key], remote[key]);
    return out;
  }
  return remote;
}

export function ContentProvider({ children }) {
  const enabled = Boolean(import.meta.env.VITE_SANITY_PROJECT_ID);
  const [state, setState] = useState({ content: fallbackContent, status: enabled ? "loading" : "fallback" });

  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    // O cliente do Sanity é carregado sob demanda: não pesa no primeiro carregamento.
    import("../lib/sanity")
      .then(({ sanity }) => sanity.fetch(siteContentQuery))
      .then((remote) => {
        if (!alive) return;
        setState({ content: merge(fallbackContent, remote), status: "ready" });
      })
      .catch((err) => {
        console.warn("[sanity] usando conteúdo local:", err.message);
        if (alive) setState({ content: fallbackContent, status: "fallback" });
      });
    return () => {
      alive = false;
    };
  }, [enabled]);

  return <ContentContext.Provider value={state}>{children}</ContentContext.Provider>;
}

export const useContent = () => useContext(ContentContext);
