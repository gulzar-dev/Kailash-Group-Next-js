export const COMPANY_QUERY = `
  *[_type == "company"] | order(slug asc) {
    slug,
    name,
    short,
    tagline,
    intro,
    practice,
    "body": pt::text(body),
    accent,
    "imageUrl": image.asset->url,
    image,
    website,
  }
`;

export const CONTACT_QUERY = `
  *[_type == "siteSettings"] | order(_createdAt desc) {
    email,
    phone,
    phoneIntl,
    address,
    addressParts,
    mailingAddress,
    mapUrl,
    mapEmbed,
    footerTagline,
    socialLinks,
    siteName,
    siteUrl,
    "logoHeaderUrl": logoHeader.asset->url,
    logoHeader,
    "logoFooterUrl": logoFooter.asset->url,
    logoFooter,
  }
`;

export const SERVICES_QUERY = `
  *[_type == "service"] | order(slug asc) {
    slug,
    title,
    desc,
    "imageUrl": image.asset->url,
    image,
  }
`;

export const TIMELINE_QUERY = `
  *[_type == "timelineEntry"] | order(sortOrder asc) {
    year,
    title,
    desc,
  }
`;

export const AWARDS_QUERY = `
  *[_type == "award"] | order(year desc) {
    year,
    title,
    org,
    sentence,
  }
`;

export const FAQS_QUERY = `
  *[_type == "faqItem"] | order(_createdAt asc) {
    question,
    "answer": pt::text(answer),
  }
`;

// Canonical community type in the deployed Studio is "communityPartner"
// (image is an uploaded asset, not a URL string).
export const COMMUNITY_QUERY = `
  *[_type == "communityPartner"] | order(_createdAt asc) {
    title,
    desc,
    tag,
    "imageUrl": image.asset->url,
    image,
  }
`;

export const IMG_QUERY = `
  *[_type == "image"] | order(_createdAt desc) {
    asset,
    alt,
    title,
  }
`;

export const HERO_QUERY = `
  *[_type == "hero"] | order(_createdAt desc) {
    heading1,
    heading2,
    subtitle,
    cta1Text,
    cta2Text,
    cta1Link,
    cta2Link,
    "backgroundImageUrl": backgroundImage.asset->url,
    backgroundImage,
    imageAlt,
  }[0]
`;

export const FOUNDERQUOTE_QUERY = `
  *[_type == "founderQuote"] | order(_createdAt desc) [0] {
    quote,
    author,
    role,
    image,
  }
`;

export const VALUEMARQUEE_QUERY = `
  *[_type in ["marqueeSection", "valueMarquee"]] | order(_updatedAt desc) [0] {
    items,
  }
`;

export const AWARDPAGE_QUERY = `
  *[_type == "awardPage"] | order(_createdAt desc) [0] {
    key,
    name,
    color,
    frame,
    items,
  }
`;

// Company by slug
export const COMPANY_BY_SLUG_QUERY = `
  *[_type == "company" && slug == $slug][0] {
    slug,
    name,
    short,
    tagline,
    intro,
    practice,
    "body": pt::text(body),
    accent,
    "imageUrl": image.asset->url,
    image,
    website,
    seo,
  }
`;

// Team member and about-value queries (new types)
export const TEAMMEMBER_QUERY = `
  *[_type == "teamMember"] | order(name asc) {
    name,
    role,
    initials,
    "imageUrl": image.asset->url,
    image,
    color,
  }
`;

export const ABOUTVALUE_QUERY = `
  *[_type == "aboutValue"] | order(order asc) {
    order,
    title,
    description,
  }
`;

// All awardPage docs (for /awards page grouping)
export const ALL_AWARDPAGES_QUERY = `
  *[_type == "awardPage"] | order(name asc) {
    key,
    name,
    color,
    frame,
    items,
  }
`;

export const ECOSYSTEMSECTION_QUERY = `
  *[_type == "ecosystemSection"] | order(_createdAt desc) [0] {
    heading,
    subheading,
    ctaText,
    "logoUrl": logoImage.asset->url,
    logoAlt,
  }
`;

export const SERVICESSECTION_QUERY = `
  *[_type == "servicesSection"] | order(_createdAt desc) [0] {
    heading,
    subheading,
  }
`;

export const ABOUTSECTION_QUERY = `
  *[_type == "aboutSection"] | order(_createdAt desc) [0] {
    heading,
    chapters,
    "portraitUrl": portraitImage.asset->url,
    portraitAlt,
    nameLabel,
    titleLabel,
  }
`;

export const COMMUNITYSECTION_QUERY = `
  *[_type == "communitySection"] | order(_createdAt desc) [0] {
    heading,
  }
`;

export const FAQSECTION_QUERY = `
  *[_type == "faqSection"] | order(_createdAt desc) [0] {
    heading,
  }
`;

export const CONTACTSECTION_QUERY = `
  *[_type == "contactSection"] | order(_createdAt desc) [0] {
    heading,
    formLabels,
    submitText,
    loadingText,
    successMessage,
    errorMessage,
    contactCards,
  }
`;

export const NAVIGATION_QUERY = `
  *[_type == "navigation"] | order(_createdAt desc) [0] {
    items,
    ctaText,
    ctaLink,
  }
`;

export const EMAILTEMPLATE_QUERY = `
  *[_type == "emailTemplate"] | order(_createdAt desc) [0] {
    enquiryNotification,
    enquiryConfirmation,
    rateLimitMessage,
    invalidRequestMessage,
    invalidSubmissionMessage,
    errorMessage,
  }
`;

export const LLMSCONTENT_QUERY = `
  *[_type == "llmsContent"] | order(_createdAt desc) [0] {
    introText,
    founderText,
    companies,
  }
`;
