// Um único listener de scroll para o site todo, limitado por requestAnimationFrame.
// Componentes se inscrevem com onScroll(fn) e recebem (scrollY, alturaDaJanela).
const subscribers = new Set();
let ticking = false;

function frame() {
  ticking = false;
  const y = window.scrollY;
  const vh = window.innerHeight;
  subscribers.forEach((fn) => fn(y, vh));
}

function request() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(frame);
  }
}

export function onScroll(fn) {
  subscribers.add(fn);
  if (subscribers.size === 1) {
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request, { passive: true });
  }
  request();
  return () => {
    subscribers.delete(fn);
    if (subscribers.size === 0) {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    }
  };
}

export const reduceMotion =
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const clamp01 = (v) => Math.min(1, Math.max(0, v));
