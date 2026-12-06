import { defineType } from "sanity";

export default defineType({
  "name": "ecosystemSection",
  "title": "Ecosystem Section",
  "type": "document",
  "fields": [
    {
      "name": "heading",
      "type": "string"
    },
    {
      "name": "subheading",
      "type": "text"
    },
    {
      "initialValue": "Discover",
      "name": "ctaText",
      "type": "string",
      "title": "CTA Text"
    },
    {
      "options": {
        "hotspot": true
      },
      "name": "logoImage",
      "type": "image"
    },
    {
      "name": "logoAlt",
      "type": "string",
      "title": "Logo Alt Text"
    }
  ]
});
