import { defineType } from "sanity";

export default defineType({
  "name": "contactSection",
  "title": "Contact Section",
  "type": "document",
  "fields": [
    {
      "name": "heading",
      "type": "string"
    },
    {
      "fields": [
        {
          "name": "nameLabel",
          "type": "string"
        },
        {
          "name": "emailLabel",
          "type": "string"
        },
        {
          "name": "phoneLabel",
          "type": "string"
        },
        {
          "name": "areaLabel",
          "type": "string"
        },
        {
          "name": "messageLabel",
          "type": "string"
        }
      ],
      "name": "formLabels",
      "type": "object"
    },
    {
      "initialValue": "Send Enquiry",
      "name": "submitText",
      "type": "string"
    },
    {
      "initialValue": "Sending...",
      "name": "loadingText",
      "type": "string"
    },
    {
      "name": "successMessage",
      "type": "text"
    },
    {
      "name": "errorMessage",
      "type": "text"
    },
    {
      "name": "areaOptions",
      "type": "array",
      "title": "Area Dropdown Options",
      "description": "Options shown in the Area field on the contact form (one option per row).",
      "of": [
        {
          "type": "string"
        }
      ]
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
              "name": "icon",
              "type": "string"
            }
          ],
          "type": "object"
        }
      ],
      "name": "contactCards",
      "type": "array"
    }
  ]
});
