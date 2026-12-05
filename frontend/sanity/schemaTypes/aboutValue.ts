import { defineType } from "@sanity";

export default defineType({
  name: "aboutValue",
  title: "About Value",
  type: "document",
  fields: [
    { name: "title", type: "string", title: "Title" },
    { name: "description", type: "text", title: "Description" },
    { name: "order", type: "number", title: "Order" },
  ],
});
