import { defineType } from "sanity";

export default defineType({
  "name": "emailTemplate",
  "title": "Email Templates",
  "type": "document",
  "fields": [
    {
      "fields": [
        {
          "name": "subject",
          "type": "string"
        },
        {
          "name": "header",
          "type": "string"
        },
        {
          "name": "body",
          "type": "text"
        }
      ],
      "name": "enquiryNotification",
      "type": "object"
    },
    {
      "fields": [
        {
          "name": "subject",
          "type": "string"
        },
        {
          "name": "header",
          "type": "string"
        },
        {
          "name": "body",
          "type": "text"
        },
        {
          "name": "footer",
          "type": "text"
        }
      ],
      "name": "enquiryConfirmation",
      "type": "object"
    },
    {
      "name": "rateLimitMessage",
      "type": "text"
    },
    {
      "name": "invalidRequestMessage",
      "type": "text"
    },
    {
      "name": "invalidSubmissionMessage",
      "type": "text"
    },
    {
      "name": "errorMessage",
      "type": "text"
    }
  ]
});
