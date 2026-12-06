import { defineType } from "@sanity";

export default defineType({
  name: "communityPartner",
  title: "Community Partner",
  type: "document",
  fields: [
    { name: "title", type: "string", title: "Title" },
    { name: "desc", type: "text", title: "Description" },
    { name: "tag", type: "string", title: "Tag" },
    { name: "image", type: "image", title: "Image" },
  ],
});
