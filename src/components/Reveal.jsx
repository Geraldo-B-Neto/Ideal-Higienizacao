import { useInView } from "../hooks/useInView";

// Surge ao entrar na tela. variant: "" (sobe) | "scale".
export default function Reveal({ as: Tag = "div", variant = "", delay = 0, className = "", style, children, ...rest }) {
  const [ref, visible] = useInView();
  return (
    <Tag
      ref={ref}
      data-reveal={variant}
      className={`${className}${visible ? " is-visible" : ""}`.trim() || undefined}
      style={delay ? { ...style, "--d": `${delay}s` } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
