import { defineType } from "sanity";

export default defineType({
  "name": "marqueeSection",
  "title": "Marquee Section",
  "type": "document",
  "fields": [
    {
      "of": [
        {
          "type": "string"
        }
      ],
      "name": "items",
      "type": "array"
    }
  ]
});
