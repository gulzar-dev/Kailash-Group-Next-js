import { defineType } from "sanity";

export default defineType({
  "name": "aboutSection",
  "title": "About Section (Homepage)",
  "type": "document",
  "fields": [
    {
      "name": "heading",
      "type": "string"
    },
    {
      "of": [
        {
          "fields": [
            {
              "name": "number",
              "type": "string"
            },
            {
              "name": "title",
              "type": "string"
            },
            {
              "name": "description",
              "type": "text"
            }
          ],
          "type": "object"
        }
      ],
      "name": "chapters",
      "type": "array"
    },
    {
      "options": {
        "hotspot": true
      },
      "name": "portraitImage",
      "type": "image"
    },
    {
      "name": "portraitAlt",
      "type": "string",
      "title": "Portrait Alt Text"
    },
    {
      "initialValue": "Amit Pall",
      "name": "nameLabel",
      "type": "string"
    },
    {
      "initialValue": "Founder & Principal",
      "name": "titleLabel",
      "type": "string"
    }
  ]
});
