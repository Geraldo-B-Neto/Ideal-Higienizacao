import { defineArrayMember, defineField, defineType } from "sanity";
import { UsersIcon } from "@sanity/icons/Users";

export const aboutPage = defineType({
  name: "aboutPage",
  title: "Quem somos",
  type: "document",
  icon: UsersIcon,
  fields: [
    defineField({ name: "summary", title: "Resumo (seção da home)", type: "text", rows: 3 }),
    defineField({ name: "checks", title: "Destaques com check (home)", type: "array", of: [defineArrayMember({ type: "string" })], validation: (r) => r.max(4) }),
    defineField({ name: "lead", title: "Texto de abertura (página)", type: "text", rows: 3 }),
    defineField({ name: "timeline", title: "Linha do tempo", type: "array", of: [defineArrayMember({ type: "timelineItem" })] }),
    defineField({ name: "values", title: "Valores", type: "array", of: [defineArrayMember({ type: "valueItem" })], validation: (r) => r.max(3) }),
    defineField({
      name: "gallery",
      title: "Galeria",
      description: "As 3 primeiras aparecem na home; as 4 primeiras, na página.",
      type: "array",
      of: [defineArrayMember({ type: "galleryItem" })],
    }),
  ],
  preview: { prepare: () => ({ title: "Quem somos" }) },
});
