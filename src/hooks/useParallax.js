import { useEffect, useRef } from "react";
import { onScroll, reduceMotion } from "../lib/scroll";

// Deslocamento vertical leve enquanto o topo da página está na tela.
export function useParallax(factor = 0.12) {
  const ref = useRef(null);
  useEffect(() => {
    if (reduceMotion) return;
    return onScroll((y, vh) => {
      if (ref.current && y < vh * 1.2) {
        ref.current.style.transform = `translate3d(0, ${(y * factor).toFixed(1)}px, 0)`;
      }
    });
  }, [factor]);
  return ref;
}
