import { Link } from "react-router-dom";

// Substitua o símbolo por <img src="/assets/logo.svg"> quando tiver o arquivo oficial.
export default function Logo({ light = false, label = "Ideal Higienização de Estofados — início" }) {
  return (
    <Link to="/" className={`logo${light ? " logo-light" : ""}`} aria-label={label}>
      <svg className="logo-mark" aria-hidden="true"><use href="#logo-mark" /></svg>
      <span className="logo-text">
        <strong>Ideal</strong>
        <small>Higienização de Estofados</small>
      </span>
    </Link>
  );
}
