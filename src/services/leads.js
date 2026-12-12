import { supabase } from "../lib/supabase";

/**
 * Registra um pedido de orçamento na tabela `leads` do Supabase.
 * A tabela e as regras de acesso estão em supabase/migrations.
 *
 * Uso:
 *   const { error } = await createLead({ name, phone, service: "estofados", source: "cta-home" });
 *
 * O RLS só permite INSERT para visitantes; por isso não pedimos a linha de volta.
 */
export async function createLead({ name, phone, service = null, message = null, source = "site" }) {
  if (!supabase) return { error: new Error("Supabase não configurado (.env.local).") };

  const row = {
    name: String(name || "").trim(),
    phone: String(phone || "").replace(/\D/g, ""),
    service,
    message: message ? String(message).trim() : null,
    source,
  };

  if (row.name.length < 2) return { error: new Error("Informe seu nome.") };
  if (row.phone.length < 10) return { error: new Error("Informe um telefone com DDD.") };

  const { error } = await supabase.from("leads").insert(row);
  return { error };
}
