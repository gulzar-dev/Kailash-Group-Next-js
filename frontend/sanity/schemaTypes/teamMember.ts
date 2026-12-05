import { defineType } from "@sanity";

export default defineType({
  name: "teamMember",
  title: "Team Member",
  type: "document",
  fields: [
    { name: "name", type: "string", title: "Name" },
    { name: "role", type: "string", title: "Role" },
    { name: "initials", type: "string", title: "Initials" },
    { name: "image", type: "string", title: "Image URL" },
    { name: "color", type: "string", title: "Accent Color" },
    { name: "order", type: "number", title: "Order" },
  ],
});
