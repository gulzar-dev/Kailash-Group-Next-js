import { defineType } from "@sanity";

export default defineType({
  name: "timeline",
  title: "Timeline Entry",
  type: "document",
  fields: [
    { name: "year", type: "string", title: "Year" },
    { name: "title", type: "string", title: "Title" },
    { name: "desc", type: "text", title: "Description" },
  ],
});