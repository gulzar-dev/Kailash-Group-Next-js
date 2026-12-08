import type { StructureResolver } from "sanity/structure";

// Use document lists rather than fixed document IDs: existing content and drafts
// remain accessible, even when their IDs differ between environments.
export const structure: StructureResolver = (S) => {
  const documents = (type: string, title: string) =>
    S.listItem().title(title).child(S.documentTypeList(type).title(title));

  const group = (id: string, title: string, items: ReturnType<typeof documents>[]) =>
    S.listItem()
      .id(id)
      .title(title)
      .child(S.list().id(`${id}-list`).title(title).items(items));

  return S.list()
    .title("Edit website")
    .items([
      group("homepage", "Homepage", [
        documents("hero", "Hero banner"),
        documents("marqueeSection", "Scrolling highlights"),
        documents("ecosystemSection", "Companies section heading"),
        documents("servicesSection", "Services section heading"),
        documents("aboutSection", "About section and founder portrait"),
        documents("timeline", "Journey timeline"),
        documents("founderQuote", "Founder quote and photo"),
        documents("awardsSection", "Awards showcase heading and images"),
        documents("communitySection", "Community section heading"),
        documents("community", "Community cards and images"),
        documents("faqSection", "FAQ section heading"),
        documents("faqItem", "Questions and answers"),
        documents("contactSection", "Contact form text"),
      ]),
      group("companies-services", "Companies and services", [
        documents("company", "Company pages"),
        documents("service", "Service cards"),
      ]),
      group("about-awards", "About and awards pages", [
        documents("teamMember", "Team members and photos"),
        documents("aboutValue", "Values"),
        documents("awardPage", "Awards and certificates"),
        documents("award", "Award records"),
      ]),
      group("site-settings", "Navigation and contact details", [
        documents("navigation", "Website menu and button"),
        documents("siteSettings", "Contact details, logos and footer"),
      ]),
      group("advanced", "Advanced settings", [
        documents("seoMetadata", "Search and social preview settings"),
        documents("emailTemplate", "Enquiry email templates"),
        documents("llmsContent", "AI crawler information"),
      ]),
    ]);
};
