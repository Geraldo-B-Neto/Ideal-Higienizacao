import { defineField, defineType } from "sanity";

// Título + descrição curta (tipos de serviço, passos do processo, valores)
export const titledText = defineType({
  name: "titledText",
  title: "Item",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Título", type: "string", validation: (r) => r.required() }),
    defineField({ name: "description", title: "Descrição", type: "text", rows: 2 }),
  ],
  preview: { select: { title: "title", subtitle: "description" } },
});

// Passo do processo: a foto troca no "Do sujo ao impecável" conforme a rolagem
export const processStep = defineType({
  name: "processStep",
  title: "Passo",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Título", type: "string", validation: (r) => r.required() }),
    defineField({ name: "description", title: "Descrição", type: "text", rows: 2 }),
    defineField({ name: "image", title: "Foto do passo", type: "image", options: { hotspot: true } }),
  ],
  preview: { select: { title: "title", subtitle: "description", media: "image" } },
});

export const faqItem = defineType({
  name: "faqItem",
  title: "Pergunta",
  type: "object",
  fields: [
    defineField({ name: "question", title: "Pergunta", type: "string", validation: (r) => r.required() }),
    defineField({ name: "answer", title: "Resposta", type: "text", rows: 3, validation: (r) => r.required() }),
  ],
  preview: { select: { title: "question", subtitle: "answer" } },
});

export const stat = defineType({
  name: "stat",
  title: "Número",
  type: "object",
  fields: [
    defineField({ name: "value", title: "Valor", type: "number", validation: (r) => r.required() }),
    defineField({ name: "prefix", title: "Prefixo", type: "string", description: 'Ex.: "+"' }),
    defineField({ name: "decimals", title: "Casas decimais", type: "number", initialValue: 0, validation: (r) => r.min(0).max(2) }),
    defineField({ name: "label", title: "Legenda", type: "string", validation: (r) => r.required() }),
  ],
  preview: {
    select: { value: "value", prefix: "prefix", label: "label" },
    prepare: ({ value, prefix, label }) => ({ title: `${prefix || ""}${value ?? ""}`, subtitle: label }),
  },
});

export const timelineItem = defineType({
  name: "timelineItem",
  title: "Marco",
  type: "object",
  fields: [
    defineField({ name: "year", title: "Ano", type: "string", description: 'Ex.: "2018" ou "Hoje"', validation: (r) => r.required() }),
    defineField({ name: "title", title: "Título", type: "string", validation: (r) => r.required() }),
    defineField({ name: "text", title: "Texto", type: "text", rows: 3 }),
  ],
  preview: { select: { title: "title", subtitle: "year" } },
});

export const valueItem = defineType({
  name: "valueItem",
  title: "Valor",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Título", type: "string", validation: (r) => r.required() }),
    defineField({ name: "text", title: "Texto", type: "text", rows: 2 }),
  ],
  preview: { select: { title: "title", subtitle: "text" } },
});

export const galleryItem = defineType({
  name: "galleryItem",
  title: "Foto",
  type: "object",
  fields: [
    defineField({ name: "image", title: "Imagem", type: "image", options: { hotspot: true }, validation: (r) => r.required() }),
    defineField({ name: "caption", title: "Legenda", type: "string", validation: (r) => r.required() }),
  ],
  preview: { select: { title: "caption", media: "image" } },
});
