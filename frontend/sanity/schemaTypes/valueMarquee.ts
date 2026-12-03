import { defineType } from "@sanity";

export default defineType({
  name: "valueMarquee",
  title: "Value Marquee",
  type: "document",
  fields: [
    { name: "items", type: "array", title: "Marquee Items", of: [{ type: "string" }] },
  ],
});