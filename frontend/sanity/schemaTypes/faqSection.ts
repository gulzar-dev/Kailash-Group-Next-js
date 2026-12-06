import { defineType } from "sanity";

export default defineType({
  "name": "faqSection",
  "title": "FAQ Section",
  "type": "document",
  "fields": [
    {
      "name": "heading",
      "type": "string"
    }
  ]
});
