import { defineType } from "sanity";

export default defineType({
  "name": "siteSettings",
  "title": "Site Settings",
  "type": "document",
  "fields": [
    {
      "initialValue": "Kailash Group",
      "name": "siteName",
      "type": "string"
    },
    {
      "initialValue": "https://kailashgroup.com.au",
      "name": "siteUrl",
      "type": "url",
      "title": "Site URL"
    },
    {
      "name": "phone",
      "type": "string"
    },
    {
      "name": "phoneIntl",
      "type": "string",
      "title": "Phone (International)"
    },
    {
      "name": "email",
      "type": "string"
    },
    {
      "name": "address",
      "type": "text",
      "title": "Address (full)"
    },
    {
      "fields": [
        {
          "name": "streetAddress",
          "type": "string"
        },
        {
          "name": "addressLocality",
          "type": "string",
          "title": "City"
        },
        {
          "name": "addressRegion",
          "type": "string",
          "title": "State"
        },
        {
          "name": "postalCode",
          "type": "string"
        },
        {
          "name": "addressCountry",
          "type": "string",
          "title": "Country"
        }
      ],
      "name": "addressParts",
      "type": "object"
    },
    {
      "name": "mapUrl",
      "type": "url",
      "title": "Google Maps URL"
    },
    {
      "name": "mapEmbed",
      "type": "url",
      "title": "Google Maps Embed URL"
    },
    {
      "options": {
        "hotspot": true
      },
      "name": "logoHeader",
      "type": "image",
      "title": "Header Logo"
    },
    {
      "options": {
        "hotspot": true
      },
      "name": "logoFooter",
      "type": "image",
      "title": "Footer Logo"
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
              "name": "url",
              "type": "url",
              "title": "URL"
            }
          ],
          "type": "object"
        }
      ],
      "name": "socialLinks",
      "type": "array"
    },
    {
      "name": "footerTagline",
      "type": "text"
    }
  ]
});
