import { defineType } from "sanity";

export default defineType({
  "name": "servicesSection",
  "title": "Services Section",
  "type": "document",
  "fields": [
    {
      "name": "heading",
      "type": "string"
    },
    {
      "name": "subheading",
      "type": "text"
    }
  ]
});
