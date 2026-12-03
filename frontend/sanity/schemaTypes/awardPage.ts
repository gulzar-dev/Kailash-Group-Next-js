import { defineType } from "@sanity";

export default defineType({
  name: "awardPage",
  title: "Award Page Company",
  type: "document",
  fields: [
    { name: "key", type: "string", title: "Key" },
    { name: "name", type: "string", title: "Company Name" },
    { name: "color", type: "string", title: "Accent Color" },
    { name: "frame", type: "string", title: "Frame Aspect (optional)" },
    {
      name: "items",
      type: "array",
      title: "Awards",
      of: [
        {
          type: "object",
          fields: [
            { name: "year", type: "string", title: "Year" },
            { name: "title", type: "string", title: "Title" },
            { name: "note", type: "string", title: "Note" },
            { name: "image", type: "string", title: "Image URL" },
          ],
        },
      ],
    },
  ],
});