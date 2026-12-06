import { defineType } from "sanity";

export default defineType({
  "name": "hero",
  "title": "Hero Section",
  "type": "document",
  "fields": [
    {
      "initialValue": "Built on Expertise.",
      "name": "heading1",
      "type": "string"
    },
    {
      "initialValue": "Driven by Purpose.",
      "name": "heading2",
      "type": "string"
    },
    {
      "name": "subtitle",
      "type": "text"
    },
    {
      "initialValue": "Explore Our Companies",
      "name": "cta1Text",
      "type": "string",
      "title": "CTA 1 Text"
    },
    {
      "initialValue": "#companies",
      "name": "cta1Link",
      "type": "string",
      "title": "CTA 1 Link"
    },
    {
      "initialValue": "Contact Us",
      "name": "cta2Text",
      "type": "string",
      "title": "CTA 2 Text"
    },
    {
      "initialValue": "#contact",
      "name": "cta2Link",
      "type": "string",
      "title": "CTA 2 Link"
    },
    {
      "options": {
        "hotspot": true
      },
      "name": "backgroundImage",
      "type": "image"
    },
    {
      "name": "imageAlt",
      "type": "string",
      "title": "Image Alt Text"
    }
  ]
});
