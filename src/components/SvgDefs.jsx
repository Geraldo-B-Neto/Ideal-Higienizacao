export const HEX_PATH =
  "M0.425,0.0375 Q0.5,0 0.575,0.0375 L0.925,0.2125 Q1,0.25 1,0.325 L1,0.675 Q1,0.75 0.925,0.7875 L0.575,0.9625 Q0.5,1 0.425,0.9625 L0.075,0.7875 Q0,0.75 0,0.675 L0,0.325 Q0,0.25 0.075,0.2125 Z";

// Formas e ícones reutilizados via <use href="#...">
export default function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <clipPath id="hex-clip" clipPathUnits="objectBoundingBox">
          <path d={HEX_PATH} />
        </clipPath>
        <symbol id="logo-mark" viewBox="0 0 87 100">
          <path fill="#12D61B" transform="scale(86.6 100)" d={HEX_PATH} />
          <circle cx="43.3" cy="50" r="23" fill="#F8F9F7" />
          <circle cx="49" cy="45" r="12" fill="#12D61B" />
        </symbol>
        <symbol id="icon-check" viewBox="0 0 24 24">
          <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" pathLength="24" />
        </symbol>
        <symbol id="icon-chat" viewBox="0 0 24 24">
          <path d="M4 12a8 8 0 1 1 3.4 6.55L4 20l1.3-3.5A7.96 7.96 0 0 1 4 12z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M9 10.5c.4 1.8 2 3.6 4.2 4.3" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </symbol>
        <symbol id="icon-phone" viewBox="0 0 24 24">
          <path d="M6 3.5h3l1.8 4.6-2.3 1.4a11 11 0 0 0 6 6l1.4-2.3 4.6 1.8v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4 5.5a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </symbol>
        <symbol id="icon-insta" viewBox="0 0 24 24">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
        </symbol>
        <symbol id="icon-pin" viewBox="0 0 24 24">
          <path d="M12 21s-7-6.1-7-11.4a7 7 0 0 1 14 0C19 14.9 12 21 12 21z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="12" cy="9.6" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </symbol>
        <symbol id="icon-clock" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </symbol>
      </defs>
    </svg>
  );
}

export function Icon({ name, className }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#icon-${name}`} />
    </svg>
  );
}

export function HexRing() {
  return (
    <svg className="hero-ring" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
      <path vectorEffect="non-scaling-stroke" d={HEX_PATH} />
    </svg>
  );
}
