import { defineType } from "sanity";

export default defineType({
  name: "awardPage",
  title: "Company Awards and Certificates",
  type: "document",
  fields: [
    { name: "key", type: "string", title: "Company Key", description: "Must match the company slug (kailash-lawyers, koala-invest, kuber-projects) or a group key like notable-recognitions." },
    { name: "name", type: "string", title: "Company Name" },
    { name: "color", type: "string", title: "Accent Color" },
    { name: "frame", type: "string", title: "Frame Aspect (optional)" },
    {
      name: "items",
      type: "array",
      title: "Awards and Certificates",
      of: [
        {
          type: "object",
          fields: [
            { name: "year", type: "string", title: "Year" },
            { name: "title", type: "string", title: "Title" },
            { name: "note", type: "string", title: "Result (Winner / Finalist / Recognition)" },
            { name: "sentence", type: "text", title: "Description Sentence", description: "One-sentence description used in search/AI text. Leave blank to auto-generate from company, result and title." },
            { name: "image", type: "image", title: "Certificate Image", options: { hotspot: true } },
          ],
        },
      ],
    },
  ],
});