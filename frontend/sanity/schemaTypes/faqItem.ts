import { defineType } from "sanity";

export default defineType({
  "name": "faqItem",
  "title": "FAQ Item",
  "type": "document",
  "fields": [
    {
      "name": "question",
      "type": "string"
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
        }
      ],
      "name": "answer",
      "type": "array"
    }
  ]
});
