import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes, SINGLETON_TYPES } from "./schemaTypes";
import { structure } from "./structure";

export default defineConfig({
  name: "default",
  title: "Ideal Higienização",
  projectId: "vc3g7s0w",
  dataset: "production",

  plugins: [structureTool({ structure }), visionTool()],

  schema: { types: schemaTypes },

  document: {
    // Singletons não aparecem no menu "criar novo"...
    newDocumentOptions: (prev, { creationContext }) =>
      creationContext.type === "global" ? prev.filter((t) => !SINGLETON_TYPES.has(t.templateId)) : prev,
    // ...nem podem ser duplicados ou apagados.
    actions: (prev, { schemaType }) =>
      SINGLETON_TYPES.has(schemaType) ? prev.filter(({ action }) => !["duplicate", "delete", "unpublish"].includes(action)) : prev,
  },
});
