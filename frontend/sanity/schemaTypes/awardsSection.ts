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
    { name: "pageTitle", type: "string", title: "Awards Page Title (first line)" },
    { name: "pageTitleAccent", type: "string", title: "Awards Page Title (accent line)" },
    { name: "pageSubtitle", type: "text", title: "Awards Page Subtitle" },
    { name: "pageCtaTitle", type: "string", title: "Awards Page CTA Title" },
    { name: "pageCtaSubtitle", type: "text", title: "Awards Page CTA Subtitle" },
    { name: "pageCtaButtonText", type: "string", title: "Awards Page CTA Button Text" },
    { name: "pageCtaButtonLink", type: "string", title: "Awards Page CTA Button Link" },
  ],
});
