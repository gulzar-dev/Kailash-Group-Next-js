import { defineType } from "sanity";

export default defineType({
  name: "aboutPage",
  title: "About Page",
  type: "document",
  fields: [
    { name: "bannerImage", type: "image", title: "Banner Image", options: { hotspot: true } },
    { name: "bannerImageAlt", type: "string", title: "Banner Image Alt Text" },
    { name: "eyebrow", type: "string", title: "Eyebrow Text" },
    { name: "headingMain", type: "string", title: "Heading (first part)" },
    { name: "headingAccent", type: "string", title: "Heading (accent part)" },
    { name: "seniorTitle", type: "string", title: "Senior Leadership Title" },
    { name: "seniorSubtitle", type: "text", title: "Senior Leadership Subtitle" },
    { name: "executiveTitle", type: "string", title: "Executive Leadership Title" },
    { name: "executiveSubtitle", type: "text", title: "Executive Leadership Subtitle" },
    { name: "journeyTitle", type: "string", title: "Journey Section Title" },
    { name: "ctaTitle", type: "string", title: "CTA Title" },
    { name: "ctaSubtitle", type: "text", title: "CTA Subtitle" },
    { name: "ctaButtonText", type: "string", title: "CTA Button Text" },
    { name: "ctaButtonLink", type: "string", title: "CTA Button Link" },
  ],
});
