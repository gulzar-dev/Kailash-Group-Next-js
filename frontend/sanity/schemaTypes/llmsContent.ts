import { defineType } from "sanity";

export default defineType({
  "name": "llmsContent",
  "title": "LLMs.txt Content",
  "type": "document",
  "fields": [
    {
      "name": "introText",
      "type": "text"
    },
    {
      "name": "founderText",
      "type": "text"
    },
    {
      "of": [
        {
          "fields": [
            {
              "name": "name",
              "type": "string"
            },
            {
              "name": "what",
              "type": "text"
            },
            {
              "of": [
                {
                  "type": "string"
                }
              ],
              "name": "services",
              "type": "array"
            },
            {
              "name": "website",
              "type": "url"
            }
          ],
          "type": "object"
        }
      ],
      "name": "companies",
      "type": "array"
    }
  ]
});
