import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: { projectId: "qttvc116", dataset: "production" },
  deployment: { appId: "signature-pictures-network" },
});
