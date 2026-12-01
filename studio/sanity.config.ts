import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemaTypes";

export default defineConfig({
  name: "signature-pictures-network",
  title: "Signature Pictures Network",
  projectId: "qttvc116",
  dataset: "production",
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
