import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { sanitySchema } from "./schemaTypes";

export default defineConfig({
  name: "kailash-group",
  title: "Kailash Group",
  projectId: "5p9x0hx0",
  dataset: "production",
  plugins: [structureTool()],
  schema: sanitySchema,
});
