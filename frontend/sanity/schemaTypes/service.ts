import { defineType } from "sanity";

export default defineType({
  "name": "service",
  "title": "Service",
  "type": "document",
  "fields": [
    {
      "name": "slug",
      "type": "string"
    },
    {
      "name": "title",
      "type": "string"
    },
    {
      "name": "desc",
      "type": "text",
      "title": "Description"
    },
    {
      "options": {
        "hotspot": true
      },
      "name": "image",
      "type": "image"
    },
    {
      "to": [
        {
          "type": "company"
        }
      ],
      "name": "company",
      "type": "reference"
    }
  ]
});
