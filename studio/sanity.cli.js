import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: { projectId: "vc3g7s0w", dataset: "production" },
  // Defina para fazer deploy: npm run deploy -> https://<studioHost>.sanity.studio
  // studioHost: "ideal-higienizacao",
});
