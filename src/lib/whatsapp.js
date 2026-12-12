export function waLink(number, message = "Olá! Gostaria de um orçamento.") {
  return `https://wa.me/${String(number).replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
