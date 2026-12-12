import { CogIcon } from "@sanity/icons/Cog";
import { UsersIcon } from "@sanity/icons/Users";
import { SINGLETON_TYPES } from "../schemaTypes";

const singleton = (S, type, title, icon) =>
  S.listItem().title(title).icon(icon).child(S.document().schemaType(type).documentId(type).title(title));

export const structure = (S) =>
  S.list()
    .title("Conteúdo")
    .items([
      singleton(S, "siteSettings", "Configurações do site", CogIcon),
      singleton(S, "aboutPage", "Quem somos", UsersIcon),
      S.divider(),
      ...S.documentTypeListItems().filter((item) => !SINGLETON_TYPES.has(item.getId())),
    ]);
