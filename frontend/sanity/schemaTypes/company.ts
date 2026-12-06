import { defineType } from "sanity";

export default defineType({
  "name": "company",
  "title": "Company",
  "type": "document",
  "fields": [
    {
      "name": "slug",
      "type": "string"
    },
    {
      "name": "name",
      "type": "string"
    },
    {
      "name": "short",
      "type": "string",
      "title": "Short Label"
    },
    {
      "name": "tagline",
      "type": "string"
    },
    {
      "name": "intro",
      "type": "text"
    },
    {
      "of": [
        {
          "type": "string"
        }
      ],
      "name": "practice",
      "type": "array",
      "title": "Practice Areas"
    },
    {
      "of": [
        {
          "lists": [
            {
              "value": "bullet",
              "title": "Bulleted list"
            },
            {
              "value": "number",
              "title": "Numbered list"
            }
          ],
          "marks": {},
          "of": [],
          "styles": [
            {
              "value": "normal",
              "title": "Normal"
            },
            {
              "value": "h1",
              "title": "Heading 1"
            },
            {
              "value": "h2",
              "title": "Heading 2"
            },
            {
              "value": "h3",
              "title": "Heading 3"
            },
            {
              "value": "h4",
              "title": "Heading 4"
            },
            {
              "value": "h5",
              "title": "Heading 5"
            },
            {
              "value": "h6",
              "title": "Heading 6"
            },
            {
              "value": "blockquote",
              "title": "Quote"
            }
          ],
          "type": "block"
        },
        {
          "options": {
            "hotspot": true
          },
          "type": "image"
        }
      ],
      "name": "body",
      "type": "array"
    },
    {
      "name": "accent",
      "type": "string",
      "title": "Accent Color (hex)"
    },
    {
      "options": {
        "hotspot": true
      },
      "name": "image",
      "type": "image"
    },
    {
      "name": "website",
      "type": "url"
    },
    {
      "fields": [
        {
          "name": "title",
          "type": "string"
        },
        {
          "name": "description",
          "type": "text"
        }
      ],
      "name": "seo",
      "type": "object",
      "title": "SEO"
    }
  ]
});
