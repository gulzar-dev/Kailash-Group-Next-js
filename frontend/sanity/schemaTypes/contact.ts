import { defineType } from "@sanity";

export default defineType({
  name: "contact",
  title: "Contact",
  type: "document",
  fields: [
    { name: "email", type: "string", title: "Email" },
    { name: "phone", type: "string", title: "Phone" },
    { name: "phoneIntl", type: "string", title: "International Phone" },
    { name: "address", type: "string", title: "Address" },
    { name: "addressParts.streetAddress", type: "string", title: "Street Address" },
    { name: "addressLocality", type: "string", title: "Locality" },
    { name: "addressRegion", type: "string", title: "Region" },
    { name: "addressPostalCode", type: "string", title: "Postcode" },
    { name: "addressCountry", type: "string", title: "Country" },
    { name: "mailingAddress", type: "string", title: "Mailing Address" },
    { name: "mapUrl", type: "string", title: "Map URL" },
    { name: "mapEmbed", type: "string", title: "Map Embed" },
  ],
});
