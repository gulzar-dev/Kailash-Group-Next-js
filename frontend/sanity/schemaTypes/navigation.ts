import { defineType } from "sanity";

export default defineType({
  "name": "navigation",
  "title": "Navigation",
  "type": "document",
  "fields": [
    {
      "of": [
        {
          "fields": [
            {
              "name": "label",
              "type": "string"
            },
            {
              "name": "href",
              "type": "string",
              "title": "Link"
            },
            {
              "initialValue": false,
              "name": "isDropdown",
              "type": "boolean",
              "title": "Has Dropdown"
            },
            {
              "of": [
                {
                  "fields": [
                    {
                      "name": "label",
                      "type": "string"
                    },
                    {
                      "name": "href",
                      "type": "string",
                      "title": "Link"
                    }
                  ],
                  "type": "object"
                }
              ],
              "name": "children",
              "type": "array",
              "title": "Dropdown Items"
            },
            {
              "name": "sortOrder",
              "type": "number"
            }
          ],
          "type": "object"
        }
      ],
      "name": "items",
      "type": "array",
      "title": "Navigation Items"
    },
    {
      "name": "ctaText",
      "type": "string",
      "title": "CTA Button Text"
    },
    {
      "name": "ctaLink",
      "type": "string",
      "title": "CTA Button Link"
    }
  ]
});
