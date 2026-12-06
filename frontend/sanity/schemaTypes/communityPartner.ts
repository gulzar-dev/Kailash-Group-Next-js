import { defineType } from "sanity";

export default defineType({
  "name": "communityPartner",
  "title": "Community Partner",
  "type": "document",
  "fields": [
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
      "name": "tag",
      "type": "string"
    }
  ]
});
