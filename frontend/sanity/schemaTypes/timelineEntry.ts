import { defineType } from "sanity";

export default defineType({
  "name": "timelineEntry",
  "title": "Timeline Entry",
  "type": "document",
  "fields": [
    {
      "name": "year",
      "type": "string"
    },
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
      "name": "sortOrder",
      "type": "number"
    }
  ]
});
