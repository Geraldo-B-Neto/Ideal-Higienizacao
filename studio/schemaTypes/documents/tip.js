import { defineField, defineType } from "sanity";
import { SparklesIcon } from "@sanity/icons/Sparkles";

export const tip = defineType({
  name: "tip",
  title: "Dica de limpeza",
  type: "document",
  icon: SparklesIcon,
  fields: [
    defineField({ name: "text", title: "Dica", type: "string", validation: (r) => r.required().max(90) }),
    defineField({ name: "image", title: "Imagem", type: "image", options: { hotspot: true } }),
    defineField({ name: "order", title: "Ordem", type: "number" }),
  ],
  orderings: [{ title: "Ordem", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "text", media: "image" } },
});
