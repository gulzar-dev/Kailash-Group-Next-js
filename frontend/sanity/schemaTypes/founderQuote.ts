import { defineType } from "@sanity";

export default defineType({
  name: "founderQuote",
  title: "Founder Quote",
  type: "document",
  fields: [
    { name: "quote", type: "text", title: "Quote" },
    { name: "author", type: "string", title: "Author" },
    { name: "role", type: "string", title: "Role" },
    { name: "image", type: "string", title: "Image URL" },
  ],
});