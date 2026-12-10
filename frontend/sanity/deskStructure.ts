import type { StructureResolver } from "sanity/structure";

// Use document lists rather than fixed document IDs: existing content and drafts
// remain accessible, even when their IDs differ between environments.
export const structure: StructureResolver = (S) => {
  const documents = (
    type: string,
    title: string,
    ordering?: { field: string; direction: "asc" | "desc" }[],
    docId?: string
  ) => {
    let list = S.documentTypeList(type).title(title);
    if (ordering) list = list.defaultOrdering(ordering);
    const item = S.listItem().title(title).child(list);
    return docId ? item.id(docId) : item;
  };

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
        documents("service", "Service cards", [{ field: "slug", direction: "asc" }]),
        documents("aboutSection", "About section and founder portrait"),
        documents("timeline", "Journey timeline", [{ field: "year", direction: "asc" }]),
        documents("founderQuote", "Founder quote and photo"),
        documents("awardsSection", "Awards showcase heading and images", undefined, "awardsSection-home"),
        documents("communitySection", "Community section heading"),
        documents("community", "Community cards and images", [{ field: "_createdAt", direction: "asc" }]),
        documents("faqSection", "FAQ section heading"),
        documents("faqItem", "Questions and answers", [{ field: "_createdAt", direction: "asc" }]),
        documents("contactSection", "Contact form text"),
      ]),
      group("companies-services", "Companies", [
        documents("company", "Company pages", [{ field: "slug", direction: "asc" }]),
      ]),
      group("about-page", "About page", [
        documents("aboutPage", "Banner, titles and CTA", undefined, "aboutPage-main"),
        documents("teamMember", "Team members and photos", [{ field: "order", direction: "asc" }]),
        documents("aboutValue", "Values", [{ field: "order", direction: "asc" }]),
      ]),
      group("awards-page", "Awards page", [
        documents("awardsSection", "Awards showcase heading and images", undefined, "awardsSection-page"),
        documents("awardPage", "Awards and certificates", [{ field: "name", direction: "asc" }]),
        documents("award", "Award records", [{ field: "year", direction: "desc" }]),
      ]),
      group("site-settings", "Navigation and contact details", [
        documents("navigation", "Website menu and button"),
        documents("siteSettings", "Contact details, logos and footer"),
      ]),
      group("advanced", "Advanced settings", [
        documents("seoMetadata", "Search and social preview settings", [{ field: "page", direction: "asc" }]),
        documents("emailTemplate", "Enquiry email templates"),
        documents("llmsContent", "AI crawler information"),
      ]),
    ]);
};
