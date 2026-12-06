import { defineType } from "sanity";

export default defineType({
  "name": "pageContent",
  "title": "Page Content",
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
      "of": [
        {
          "fields": [
            {
              "name": "sectionId",
              "type": "string",
              "title": "Section ID"
            },
            {
              "name": "heading",
              "type": "string"
            },
            {
              "name": "subtitle",
              "type": "text"
            },
            {
              "name": "ctaText",
              "type": "string",
              "title": "CTA Text"
            },
            {
              "name": "ctaLink",
              "type": "string",
              "title": "CTA Link"
            }
          ],
          "type": "object"
        }
      ],
      "name": "sections",
      "type": "array"
    }
  ]
});
