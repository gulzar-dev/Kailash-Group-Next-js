import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { sanitySchema } from "./schemaTypes";
import { structure } from "./deskStructure";

export default defineConfig({
  name: "kailash-group",
  title: "Kailash Group",
  projectId: "5p9x0hx0",
  dataset: "production",
  plugins: [structureTool({ structure })],
  schema: sanitySchema,
});
