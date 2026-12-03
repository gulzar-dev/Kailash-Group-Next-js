import { defineType } from "@sanity";

export default defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    { name: "slug", type: "string", title: "Slug" },
    { name: "title", type: "string", title: "Title" },
    { name: "desc", type: "text", title: "Description" },
    { name: "image", type: "string", title: "Image URL" },
  ],
});