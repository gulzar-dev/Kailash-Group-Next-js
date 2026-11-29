import { defineType } from "@sanity";

export default defineType({
  name: "hero",
  title: "Hero Section",
  type: "document",
  fields: [
    { name: "title", type: "string", title: "Title" },
    { name: "subtitle", type: "string", title: "Subtitle" },
    { name: "description", type: "text", title: "Description" },
    { name: "ctaPrimary", type: "string", title: "Primary CTA Text" },
    { name: "ctaSecondary", type: "string", title: "Secondary CTA Text" },
    { name: "backgroundImage", type: "string", title: "Background Image URL" },
  ],
});