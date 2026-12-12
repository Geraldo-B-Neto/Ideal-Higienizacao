import { defineArrayMember, defineField, defineType } from "sanity";
import { PackageIcon } from "@sanity/icons/Package";

export const service = defineType({
  name: "service",
  title: "Serviço",
  type: "document",
  icon: PackageIcon,
  groups: [
    { name: "main", title: "Principal", default: true },
    { name: "images", title: "Imagens" },
    { name: "details", title: "Detalhes" },
  ],
  fields: [
    defineField({ name: "name", title: "Nome", type: "string", group: "main", description: 'Ex.: "Tapetes"', validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Endereço da página",
      type: "slug",
      group: "main",
      description: "Vira /servicos/<endereço>",
      options: { source: "name", maxLength: 60 },
      validation: (r) => r.required(),
    }),
    defineField({ name: "number", title: "Número", type: "string", group: "main", description: 'Ex.: "01"' }),
    defineField({ name: "order", title: "Ordem", type: "number", group: "main" }),
    defineField({ name: "shortDescription", title: "Descrição curta (card da home)", type: "string", group: "main" }),
    defineField({ name: "lead", title: "Texto de abertura", type: "text", rows: 3, group: "main" }),

    defineField({ name: "image", title: "Foto principal", type: "image", group: "images", options: { hotspot: true } }),
    defineField({ name: "beforeImage", title: "Antes", type: "image", group: "images", options: { hotspot: true } }),
    defineField({ name: "afterImage", title: "Depois", type: "image", group: "images", options: { hotspot: true } }),
    defineField({
      name: "resultImage",
      title: "Foto de resultado (montagem antes/depois)",
      type: "image",
      group: "images",
      description: "Usada quando não há um par Antes/Depois tirado do mesmo ângulo.",
      options: { hotspot: true },
    }),
    defineField({ name: "resultCaption", title: "Legenda da foto de resultado", type: "string", group: "images" }),
    defineField({ name: "resultReversed", title: "Montagem invertida (depois à esquerda)", type: "boolean", group: "images", initialValue: false }),
    defineField({ name: "compareZoom", title: "Zoom do comparador", type: "number", group: "images", description: "Aproxima a área da sujeira. Ex.: 1.4 (1 = sem zoom)", validation: (r) => r.min(1).max(3) }),
    defineField({ name: "compareFocus", title: "Ponto de foco do comparador", type: "string", group: "images", description: 'Posição da área da sujeira, ex.: "70% 45%" (horizontal, vertical)' }),

    defineField({ name: "types", title: "O que higienizamos", type: "array", group: "details", of: [defineArrayMember({ type: "titledText" })] }),
    defineField({ name: "benefits", title: "Benefícios", type: "array", group: "details", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "faq", title: "Dúvidas frequentes", type: "array", group: "details", of: [defineArrayMember({ type: "faqItem" })] }),
  ],
  orderings: [{ title: "Ordem", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "shortDescription", media: "image" } },
});
