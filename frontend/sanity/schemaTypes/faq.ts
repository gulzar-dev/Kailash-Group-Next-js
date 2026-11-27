import { defineType } from "@sanity";

export default defineType({
  name: "faq",
  title: "FAQ",
  type: "document",
  fields: [
    { name: "q", type: "string", title: "Question" },
    { name: "a", type: "text", title: "Answer" },
  ],
});