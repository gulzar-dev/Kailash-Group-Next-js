import { defineType } from "sanity";

export default defineType({
  "name": "linkedinPost",
  "title": "LinkedIn Post",
  "type": "document",
  "fields": [
    {
      "name": "postId",
      "type": "string",
      "title": "ID"
    },
    {
      "name": "date",
      "type": "date"
    },
    {
      "name": "excerpt",
      "type": "text"
    },
    {
      "name": "tag",
      "type": "string"
    },
    {
      "name": "reactions",
      "type": "number"
    },
    {
      "name": "permalink",
      "type": "url"
    },
    {
      "name": "image",
      "type": "image"
    }
  ]
});
