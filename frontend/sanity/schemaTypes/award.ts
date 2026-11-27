import { defineType } from "@sanity";

export default defineType({
  name: "award",
  title: "Award",
  type: "document",
  fields: [
    { name: "year", type: "string", title: "Year" },
    { name: "title", type: "string", title: "Title" },
    { name: "org", type: "string", title: "Organization" },
    { name: "sentence", type: "text", title: "Description" },
  ],
});