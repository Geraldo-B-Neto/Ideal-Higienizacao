import { Link } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Página não encontrada — Ideal");
  return (
    <section className="not-found">
      <p className="svc-eyebrow">Erro 404</p>
      <h1 className="svc-title">Essa página <em>sumiu</em> como mancha bem tratada.</h1>
      <Link to="/" className="btn btn-big">Voltar para o início</Link>
    </section>
  );
}
