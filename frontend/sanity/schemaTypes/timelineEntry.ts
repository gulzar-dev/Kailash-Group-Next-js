import { defineType } from "@sanity";

export default defineType({
  name: "timelineEntry",
  title: "Timeline Entry",
  type: "document",
  fields: [
    { name: "year", type: "string", title: "Year" },
    { name: "title", type: "string", title: "Title" },
    { name: "description", type: "text", title: "Description" },
    { name: "order", type: "number", title: "Order" },
  ],
});
