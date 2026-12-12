import { useEffect, useRef, useState } from "react";
import { reduceMotion } from "../lib/scroll";
import { imageUrl } from "../lib/image";

// Comparador antes/depois com ponto arrastável (mouse, toque e teclado).
// Mudar resetKey volta o ponto para o meio (ex.: ao trocar de depoimento).
// zoom/focus aproximam as duas fotos igualmente na área da sujeira (ex.: 1.35 e "78% 45%").
export default function Compare({ before, after, className = "", resetKey, zoom, focus }) {
  const ref = useRef(null);
  const touched = useRef(false);
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [hinting, setHinting] = useState(false);
  const [broken, setBroken] = useState({});

  const set = (v) => setPos(Math.min(100, Math.max(0, v)));
  const fromEvent = (e) => {
    const r = ref.current.getBoundingClientRect();
    set(((e.clientX - r.left) / r.width) * 100);
  };

  useEffect(() => setPos(50), [resetKey]);

  // Na primeira vez que aparece, balança o ponto para mostrar que é arrastável.
  useEffect(() => {
    if (reduceMotion) return;
    const el = ref.current;
    const timers = [];
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        setHinting(true);
        [32, 68, 50].forEach((v, i) =>
          timers.push(setTimeout(() => !touched.current && set(v), 400 + i * 750))
        );
        timers.push(setTimeout(() => setHinting(false), 400 + 3 * 750));
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  const onPointerDown = (e) => {
    touched.current = true;
    setHinting(false);
    setDragging(true);
    ref.current.setPointerCapture(e.pointerId);
    fromEvent(e);
  };
  const onPointerMove = (e) => dragging && fromEvent(e);
  const stop = () => setDragging(false);

  const onKeyDown = (e) => {
    const step = e.shiftKey ? 10 : 2;
    const map = { ArrowLeft: pos - step, ArrowRight: pos + step, Home: 0, End: 100 };
    if (!(e.key in map)) return;
    e.preventDefault();
    touched.current = true;
    set(map[e.key]);
  };

  const imgStyle = zoom > 1 || focus
    ? { objectPosition: focus || "50% 50%", transform: `scale(${zoom || 1})`, transformOrigin: focus || "50% 50%" }
    : undefined;

  const classes = ["compare", className, dragging && "is-dragging", hinting && "is-hinting"].filter(Boolean).join(" ");

  return (
    <div
      ref={ref}
      className={classes}
      style={{ "--pos": `${pos}%` }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stop}
      onPointerCancel={stop}
    >
      <div className="compare-layer compare-before">
        {before && !broken[before] && <img src={imageUrl(before, 1400)} style={imgStyle} alt="Antes da higienização" onError={() => setBroken((b) => ({ ...b, [before]: true }))} />}
      </div>
      <div className="compare-layer compare-after">
        {after && !broken[after] && <img src={imageUrl(after, 1400)} style={imgStyle} alt="Depois da higienização" onError={() => setBroken((b) => ({ ...b, [after]: true }))} />}
      </div>
      <span className="compare-chip compare-chip-before">Antes</span>
      <span className="compare-chip compare-chip-after">Depois</span>
      <span className="compare-line" aria-hidden="true" />
      <button
        type="button"
        className="compare-handle"
        role="slider"
        aria-label="Comparar antes e depois"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={onKeyDown}
      >
        <span className="hex compare-dot"><span aria-hidden="true">‹ ›</span></span>
      </button>
    </div>
  );
}
