import { defineType } from "sanity";

export default defineType({
  "name": "seoMetadata",
  "title": "SEO Metadata",
  "type": "document",
  "fields": [
    {
      "options": {
        "list": [
          {
            "title": "Homepage",
            "value": "/"
          },
          {
            "title": "About",
            "value": "/about"
          },
          {
            "title": "Awards",
            "value": "/awards"
          }
        ],
        "layout": "radio"
      },
      "name": "page",
      "type": "string"
    },
    {
      "name": "title",
      "type": "string"
    },
    {
      "name": "description",
      "type": "text"
    },
    {
      "name": "ogImage",
      "type": "image",
      "title": "OG Image"
    }
  ]
});
