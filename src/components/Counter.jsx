import { useEffect, useState } from "react";
import { useInView } from "../hooks/useInView";
import { reduceMotion } from "../lib/scroll";

const format = (n, decimals) =>
  n.toLocaleString("pt-BR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

// Número que conta até o valor final quando aparece na tela.
export default function Counter({ value, decimals = 0, prefix = "" }) {
  const [ref, inView] = useInView({ threshold: 0.6 });
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 1400);
      setShown(value * (1 - Math.pow(1 - t, 3)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return <dt ref={ref}>{prefix}{format(shown, decimals)}</dt>;
}
