import { defineArrayMember, defineField, defineType } from "sanity";
import { CogIcon } from "@sanity/icons/Cog";

const image = (name, title, group = "images") =>
  defineField({ name, title, type: "image", group, options: { hotspot: true } });

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Configurações do site",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "contact", title: "Contato", default: true },
    { name: "images", title: "Imagens" },
    { name: "content", title: "Conteúdo" },
  ],
  fields: [
    defineField({
      name: "whatsapp",
      title: "WhatsApp",
      type: "string",
      group: "contact",
      description: "Só números, com DDI e DDD. Ex.: 5534999999999",
      validation: (r) => r.regex(/^\d{12,13}$/, { name: "telefone" }).error("Use só números: 55 + DDD + número."),
    }),
    defineField({ name: "phoneDisplay", title: "Telefone (como aparece no site)", type: "string", group: "contact", description: "Ex.: (34) 99999-9999" }),
    defineField({ name: "address", title: "Endereço", type: "string", group: "contact" }),
    defineField({ name: "hours", title: "Horário de atendimento", type: "string", group: "contact" }),
    defineField({ name: "instagram", title: "Instagram (link)", type: "url", group: "contact" }),

    image("heroImage", "Foto do topo (estofado impecável)"),
    image("ctaImage", "Foto da chamada final"),
    image("aboutImage", "Foto da seção Quem somos (equipe ou sede)"),

    defineField({
      name: "stats",
      title: "Números",
      type: "array",
      group: "content",
      of: [defineArrayMember({ type: "stat" })],
      validation: (r) => r.max(3),
    }),
    defineField({
      name: "processSteps",
      title: "Passos do processo",
      description: 'Usados no "Do sujo ao impecável" (a foto de cada passo troca com a rolagem) e nas páginas de serviço.',
      type: "array",
      group: "content",
      of: [defineArrayMember({ type: "processStep" })],
    }),
  ],
  preview: { prepare: () => ({ title: "Configurações do site" }) },
});
