import { defineType } from "sanity";

export default defineType({
  name: "community",
  title: "Community Cause",
  type: "document",
  fields: [
    { name: "title", type: "string", title: "Title" },
    { name: "desc", type: "text", title: "Description" },
    { name: "tag", type: "string", title: "Tag" },
    { name: "image", type: "image", title: "Image", options: { hotspot: true } },
  ],
});
