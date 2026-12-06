import { defineType } from "sanity";

export default defineType({
  "name": "award",
  "title": "Award",
  "type": "document",
  "fields": [
    {
      "name": "year",
      "type": "string"
    },
    {
      "name": "title",
      "type": "string"
    },
    {
      "name": "org",
      "type": "string",
      "title": "Organization"
    },
    {
      "name": "sentence",
      "type": "text"
    }
  ]
});
