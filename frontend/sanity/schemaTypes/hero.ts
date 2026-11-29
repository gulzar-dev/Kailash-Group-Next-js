import { defineType } from "@sanity";

export default defineType({
  name: "hero",
  title: "Hero Section",
  type: "document",
  fields: [
    { name: "heading1", type: "string", title: "Main Title (Heading 1)" },
    { name: "heading2", type: "string", title: "Subtitle (Heading 2)" },
    { name: "subtitle", type: "text", title: "Description" },
    { name: "cta1Text", type: "string", title: "Primary CTA Text" },
    { name: "cta2Text", type: "string", title: "Secondary CTA Text" },
    { name: "cta1Link", type: "string", title: "Primary CTA Link" },
    { name: "cta2Link", type: "string", title: "Secondary CTA Link" },
    { name: "backgroundImage", type: "string", title: "Background Image URL" },
    { name: "imageAlt", type: "string", title: "Background Image Alt Text" },
  ],
});