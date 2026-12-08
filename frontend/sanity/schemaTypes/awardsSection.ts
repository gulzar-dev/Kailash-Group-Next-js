import { defineType } from "sanity";

export default defineType({
  name: "awardsSection",
  title: "Awards Showcase",
  type: "document",
  fields: [
    { name: "heading", type: "string", title: "Homepage Heading" },
    { name: "showcaseImage", type: "image", title: "Homepage Showcase Image", options: { hotspot: true } },
    { name: "showcaseImageAlt", type: "string", title: "Homepage Showcase Image Alt Text" },
    { name: "pageHeroImage", type: "image", title: "Awards Page Hero Image", options: { hotspot: true } },
    { name: "pageHeroImageAlt", type: "string", title: "Awards Page Hero Image Alt Text" },
  ],
});
