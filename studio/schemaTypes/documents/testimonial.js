import { defineField, defineType } from "sanity";
import { CommentIcon } from "@sanity/icons/Comment";

export const testimonial = defineType({
  name: "testimonial",
  title: "Depoimento",
  type: "document",
  icon: CommentIcon,
  fields: [
    defineField({ name: "name", title: "Nome", type: "string", validation: (r) => r.required() }),
    defineField({ name: "source", title: "Origem", type: "string", description: "Ex.: Avaliação no Google" }),
    defineField({ name: "quote", title: "Depoimento", type: "text", rows: 3, validation: (r) => r.required().max(160) }),
    defineField({ name: "avatar", title: "Foto do cliente", type: "image", options: { hotspot: true } }),
    defineField({ name: "before", title: "Antes", type: "image", options: { hotspot: true } }),
    defineField({ name: "after", title: "Depois", type: "image", options: { hotspot: true } }),
    defineField({ name: "compareZoom", title: "Zoom do comparador", type: "number", description: "Aproxima a área da sujeira. Ex.: 1.4 (1 = sem zoom)", validation: (r) => r.min(1).max(3) }),
    defineField({ name: "compareFocus", title: "Ponto de foco do comparador", type: "string", description: 'Posição da área da sujeira, ex.: "70% 45%" (horizontal, vertical)' }),
    defineField({ name: "order", title: "Ordem", type: "number" }),
  ],
  orderings: [{ title: "Ordem", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "quote", media: "avatar" } },
});
