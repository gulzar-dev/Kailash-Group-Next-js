import { defineType } from "@sanity";

export default defineType({
  name: "image",
  title: "Image",
  type: "document",
  fields: [
    { name: "asset", type: "string", title: "Image URL" },
    { name: "alt", type: "string", title: "Alt Text" },
    { name: "title", type: "string", title: "Title" },
  ],
});
