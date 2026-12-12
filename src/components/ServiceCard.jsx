import { Link } from "react-router-dom";
import Media from "./Media";
import Reveal from "./Reveal";

export default function ServiceCard({ service, delay = 0, showDescription = true }) {
  return (
    <Reveal as={Link} to={`/servicos/${service.slug}`} className="service" delay={delay}>
      <span className="service-num">{service.number}</span>
      <div className="service-frame">
        <Media src={service.image} alt={service.name} label={`Foto: ${service.name.toLowerCase()}`} width={600} />
        <span className={`tag${service.name.length > 11 ? " is-long" : ""}`}>{service.name}</span>
      </div>
      {showDescription && <p className="service-desc">{service.shortDescription}</p>}
    </Reveal>
  );
}
