import { useState } from "react";
import { imageUrl } from "../lib/image";

// Bloco de imagem com placeholder: sem foto (ou se ela falhar), mostra o rótulo cinza.
export default function Media({ src, alt = "", label = "", width = 900, className = "", eager = false, children }) {
  const [failed, setFailed] = useState(null);
  const showImg = src && failed !== src;

  return (
    <div className={`media ${className}`.trim()} data-label={label}>
      {showImg && (
        <img
          src={imageUrl(src, width)}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          onError={() => setFailed(src)}
        />
      )}
      {children}
    </div>
  );
}
