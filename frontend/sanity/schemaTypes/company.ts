import { defineType } from "@sanity";

export default defineType({
  name: "company",
  title: "Company",
  type: "document",
  fields: [
    { name: "slug", type: "string", title: "Slug" },
    { name: "name", type: "string", title: "Name" },
    { name: "short", type: "string", title: "Short Name" },
    { name: "tagline", type: "string", title: "Tagline" },
    { name: "intro", type: "string", title: "Intro" },
    { name: "practice", type: "array", title: "Practice Areas", of: [{ type: "string" }] },
    { name: "body", type: "text", title: "Body" },
    { name: "accent", type: "string", title: "Accent Color" },
    { name: "image", type: "string", title: "Image URL" },
    { name: "website", type: "url", title: "Website" },
  ],
});