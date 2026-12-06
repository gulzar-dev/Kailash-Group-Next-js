// Central content data for Kailash Group, sourced from kailashgroup.com.au

export const CONTACT = {
  phone: "02 9633 4233",
  phoneIntl: "+61 2 9633 4233",
  email: "info@kailashgroup.com.au",
  address: "Suite 1, Level 2, 60 Phillip Street, Parramatta NSW 2150, Australia",
  addressParts: {
    streetAddress: "Suite 1, Level 2, 60 Phillip Street",
    addressLocality: "Parramatta",
    addressRegion: "NSW",
    postalCode: "2150",
    addressCountry: "AU",
  },
  mailingAddress: "PO Box 1220, Parramatta NSW 2124",
  mapUrl: "https://maps.app.goo.gl/U8qqMxhN64TUYtFm9",
  mapEmbed:
    "https://www.google.com/maps?q=60+Phillip+Street+Parramatta+NSW+2150&output=embed",
};

const IMG = {
  legal: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1400&q=80",
  invest: "/services-koala.png",
  develop: "/services-kuber.png",
  apartment: "/services-koala.png",
  housing: "/services-kuber.png",
};

export const COMPANIES = [
  {
    slug: "kailash-lawyers",
    name: "Kailash Lawyers & Consultants",
    short: "Property & Commercial Law",
    tagline: "Expert legal counsel for property, conveyancing and commercial matters",
    intro: "Kailash Lawyers & Consultants is a full-service law firm based in Parramatta, NSW. We provide expert legal counsel in property law, conveyancing, and commercial law for individuals and businesses across Australia.",
    practice: ["Property Law", "Conveyancing", "Commercial Law", "Estate Planning", "Litigation"],
    body: "Our team of experienced lawyers delivers tailored legal solutions with a client-focused approach. From property transactions to business structuring, we ensure every detail is handled with professionalism and care.",
    accent: "#0A2540",
    image: "/services-koala.png",
    website: "https://kailashlawyers.com.au",
  },
  {
    slug: "koala-invest",
    name: "Koala Invest",
    short: "Property Investment Advisory",
    tagline: "Research-led property investment advisory services",
    intro: "Koala Invest provides licensed, research-led residential property advisory across Australia. We help investors identify growth suburbs, evaluate development opportunities, and build diversified property portfolios.",
    practice: ["Suburb Research", "Portfolio Strategy", "Buyer Representation", "Market Analysis"],
    body: "Our advisory team combines local market expertise with data-driven insights to deliver trustworthy property investment guidance. We help you navigate the complexities of the Australian property market with confidence.",
    accent: "#1E4E8C",
    image: "/services-invest.png",
    website: "https://koalainvest.com.au",
  },
  {
    slug: "kuber-projects",
    name: "Kuber Projects",
    short: "Low-Rise Property Developer",
    tagline: "End-to-end delivery of residential developments",
    intro: "Kuber Projects delivers end-to-end low-rise residential developments, from site acquisition and feasibility through to handover and investor returns.",
    practice: ["Site Acquisition", "Feasibility Studies", "Development Management", "Project Delivery", "Investor Reporting"],
    body: "Our development arm manages every stage of the property lifecycle. We combine strategic land selection, expert project management, and quality construction to deliver homes that communities love and investors trust.",
    accent: "#C6A15B",
    image: "/services-kuber.png",
    website: "https://kuberprojects.com.au",
  },
];

export const SERVICES = [];

export const TIMELINE = [
  {
    year: "2011",
    title: "Kailash Lawyers & Consultants",
    desc: "A full-service law firm established in the heart of Parramatta.",
  },
  {
    year: "2015",
    title: "Koala Invest",
    desc: "Research-led property investment advisory launched to guide Australian investors.",
  },
  {
    year: "2019",
    title: "Kuber Projects",
    desc: "Property development arm formed to deliver low-rise residential communities.",
  },
  {
    year: "2019",
    title: "An Integrated Group",
    desc: "Legal, investment and development unite under the Kailash Group brand.",
  },
];

export const AWARDS = [
  {
    year: "2023",
    title: "Australian Small Business Champion Awards",
    org: "Legal Services",
    sentence: "Finalist recognition for legal services excellence.",
  },
  {
    year: "2025",
    title: "PropertyGuru Asia Property Awards",
    org: "(Australia)",
    sentence: "Winner - Best Breakthrough Developer and Housing Development awards.",
  },
  {
    year: "2022",
    title: "NSW Volunteer of the Year",
    org: "NSW Government",
    sentence: "Recognition for volunteer contributions.",
  },
];

export const FAQS = [];

export const COMMUNITY = [
  {
    title: "Supporting Native Wildlife",
    desc: "We're committed to supporting native wildlife and contributing to its protection and preservation.",
    image: "https://images.unsplash.com/photo-1610616649366-93774a4ee9d4?auto=format&fit=crop&w=1400&q=80",
    tag: "Wildlife",
  },
  {
    title: "Art of Living",
    desc: "A proud supporter of the Art of Living Foundation, operating in 180 countries toward a stress-free, violence-free society.",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1400&q=80",
    tag: "Wellbeing",
  },
  {
    title: "Pro Bono Services",
    desc: "Giving back to the community through pro bono legal support, helping individuals and those in need access legal guidance with dignity, compassion and care.",
    image: "/pro-bono-giving-back.webp",
    tag: "Pro Bono",
  },
];

export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1920&q=80",
  portrait: "/amit-pall.webp",
  trophy: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&w=1000&q=80",
};

export const HERO = {
  heading1: "Built on Expertise.",
  heading2: "Driven by Purpose.",
  subtitle:
    "We bring legal, property investment and development across Australia into one connected group, creating lasting value for people and communities nationwide.",
  cta1Text: "Explore Our Companies",
  cta2Text: "Contact Us",
  cta1Link: "#companies",
  cta2Link: "#contact",
  backgroundImage: IMAGES.hero,
  imageAlt: "Australian skyline",
};

// ---- Sanity-backed content loaders (fall back to hardcoded data) ----
// Each loader tries Sanity first; on any error or empty result it returns the
// hardcoded constant above, so the site keeps working even without Sanity.

import { sanityFetch } from "@/lib/sanity";
import {
  COMPANY_QUERY,
  CONTACT_QUERY,
  SERVICES_QUERY,
  TIMELINE_QUERY,
  AWARDS_QUERY,
  FAQS_QUERY,
  COMMUNITY_QUERY,
  HERO_QUERY,
  FOUNDERQUOTE_QUERY,
  VALUEMARQUEE_QUERY,
  AWARDPAGE_QUERY,
  COMPANY_BY_SLUG_QUERY,
  TEAMMEMBER_QUERY,
  ABOUTVALUE_QUERY,
  ALL_AWARDPAGES_QUERY,
  ECOSYSTEMSECTION_QUERY,
  SERVICESSECTION_QUERY,
  ABOUTSECTION_QUERY,
  COMMUNITYSECTION_QUERY,
  FAQSECTION_QUERY,
  CONTACTSECTION_QUERY,
  NAVIGATION_QUERY,
  EMAILTEMPLATE_QUERY,
  LLMSCONTENT_QUERY,
} from "@/lib/queries";

const toImg = (item) => item.imageUrl || (typeof item.image === "string" ? item.image : "");

export const getCompanies = async () => {
  const data = await sanityFetch(COMPANY_QUERY);
  return Array.isArray(data) && data.length
    ? data.map((c) => ({ ...c, image: toImg(c), practice: Array.isArray(c.practice) ? c.practice : [], body: c.body ?? "" }))
    : COMPANIES;
};

export const getContact = async () => {
  const data = await sanityFetch(CONTACT_QUERY);
  if (Array.isArray(data) && data.length) {
    const doc = data[0];
    return {
      ...CONTACT,
      ...doc,
      address: doc.address ?? CONTACT.address,
      addressParts: doc.addressParts ?? CONTACT.addressParts,
      mailingAddress: doc.mailingAddress ?? CONTACT.mailingAddress,
      logoHeader: doc.logoHeaderUrl || (typeof doc.logoHeader === "string" ? doc.logoHeader : ""),
      logoFooter: doc.logoFooterUrl || (typeof doc.logoFooter === "string" ? doc.logoFooter : ""),
    };
  }
  return CONTACT;
};

export const getServices = async () => {
  const data = await sanityFetch(SERVICES_QUERY);
  return Array.isArray(data) && data.length ? data.map((svc) => ({ ...svc, image: toImg(svc) })) : SERVICES;
};

export const getTimeline = async () => {
  const data = await sanityFetch(TIMELINE_QUERY);
  return Array.isArray(data) && data.length ? data : TIMELINE;
};

export const getAwards = async () => {
  const data = await sanityFetch(AWARDS_QUERY);
  return Array.isArray(data) && data.length ? data : AWARDS;
};

export const getFaqs = async () => {
  const data = await sanityFetch(FAQS_QUERY);
  return Array.isArray(data) && data.length
    ? data.map((f) => ({ q: f.question, a: f.answer }))
    : FAQS;
};

export const getCommunity = async () => {
  const data = await sanityFetch(COMMUNITY_QUERY);
  return Array.isArray(data) && data.length ? data.map((c) => ({ ...c, image: toImg(c) })) : COMMUNITY;
};

export const getHero = async () => {
  const data = await sanityFetch(HERO_QUERY);
  if (data && data.heading1) {
    return { ...data, backgroundImage: data.backgroundImageUrl || (typeof data.backgroundImage === "string" ? data.backgroundImage : "") };
  }
  return HERO;
};

export const getFounderQuote = async () => {
  const data = await sanityFetch(FOUNDERQUOTE_QUERY);
  return data ? data : FOUNDERQUOTE_FALLBACK;
};

export const getValueMarquee = async () => {
  const data = await sanityFetch(VALUEMARQUEE_QUERY);
  if (data && Array.isArray(data.items) && data.items.length) return data.items;
  return VALUEMARQUEE_FALLBACK;
};

export const getEcosystemSection = async () => (await sanityFetch(ECOSYSTEMSECTION_QUERY)) || null;

export const getServicesSection = async () => (await sanityFetch(SERVICESSECTION_QUERY)) || null;

export const getAboutSection = async () => (await sanityFetch(ABOUTSECTION_QUERY)) || null;

export const getCommunitySection = async () => (await sanityFetch(COMMUNITYSECTION_QUERY)) || null;

export const getFaqSection = async () => (await sanityFetch(FAQSECTION_QUERY)) || null;

export const getContactSection = async () => (await sanityFetch(CONTACTSECTION_QUERY)) || null;

export const getEmailTemplate = async () => (await sanityFetch(EMAILTEMPLATE_QUERY)) || null;

export const getLlmsContent = async () => (await sanityFetch(LLMSCONTENT_QUERY)) || null;

export const getNavigation = async () => {
  const data = await sanityFetch(NAVIGATION_QUERY);
  if (data && Array.isArray(data.items) && data.items.length) {
    const items = [...data.items]
      .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
      .map((it) => ({
        label: it.label,
        to: it.href,
        isDropdown: !!it.isDropdown,
        isPage: typeof it.href === "string" && it.href.startsWith("/"),
      }));
    return { items, ctaText: data.ctaText || "Contact Us", ctaLink: data.ctaLink || "#contact" };
  }
  return null;
};

export const getAwardPage = async () => {
  const data = await sanityFetch(AWARDPAGE_QUERY);
  return data ? { ...data, items: Array.isArray(data.items) ? data.items : [] } : AWARDPAGE_FALLBACK;
};

export const getCompanyBySlug = async (slug) => {
  const data = await sanityFetch(COMPANY_BY_SLUG_QUERY, { slug });
  if (data) {
    return {
      ...data,
      practice: Array.isArray(data.practice) ? data.practice : (data.practice ? [data.practice] : []),
      body: data.body ?? '',
      image: data.imageUrl || (typeof data.image === "string" ? data.image : ""),
    };
  }
  return COMPANIES.find(c => c.slug === slug) || null;
};

export const getTeamMembers = async () => {
  const data = await sanityFetch(TEAMMEMBER_QUERY);
  return Array.isArray(data) && data.length ? data.map((m) => ({ ...m, image: toImg(m) })) : TEAM_MEMBERS_FALLBACK;
};

export const getAboutValues = async () => {
  const data = await sanityFetch(ABOUTVALUE_QUERY);
  return Array.isArray(data) && data.length ? data : ABOUT_VALUES_FALLBACK;
};

export const getAwardPages = async () => {
  const data = await sanityFetch(ALL_AWARDPAGES_QUERY);
  return Array.isArray(data) && data.length
    ? data.map((page) => ({ ...page, items: Array.isArray(page.items) ? page.items : [] }))
    : AWARD_PAGES_FALLBACK;
};

// ---- Sanity type fallbacks (hardcoded defaults used when Sanity is empty/unavailable) ----

export const FOUNDERQUOTE_FALLBACK = {
  quote: "\u201CIntegrity, expertise and purpose, that\u2019s the standard we hold ourselves to, every single time.\u201D",
  author: "Amit Pall",
  role: "Founder & CEO",
  image: "/amit-pall.webp",
};

export const VALUEMARQUEE_FALLBACK = [
  "Award-Winning Group",
  "Recognised Since 2021",
  "Local Business Award Winner",
  "Australian Small Business Champion Finalist",
  "PropertyGuru Asia Property Awards Winner 2025",
  "Best Investment Housing Development",
  "Best Housing Development – WA",
];

export const AWARDPAGE_FALLBACK = {
  key: "kailash",
  name: "Kailash Group",
  color: "#0A2540",
  frame: "16:9",
  items: [
    {
      year: "2025",
      title: "Best Breakthrough Developer",
      note: "Kuber Projects won Best Breakthrough Developer at the PropertyGuru Asia Property Awards in 2025.",
      image: "/award-feather.png",
    },
    {
      year: "2025",
      title: "Best Housing Development (WA)",
      note: "Kuber Projects won Best Housing Development (Western Australia) at the PropertyGuru Asia Property Awards in 2025.",
      image: "/award-feather.png",
    },
    {
      year: "2025",
      title: "Best Investment Housing Development",
      note: "Kuber Projects won Best Investment Housing Development at the PropertyGuru Asia Property Awards in 2025.",
      image: "/award-feather.png",
    },
    {
      year: "2022",
      title: "NSW Volunteer of the Year",
      note: "Kailash Lawyers & Consultants received NSW Volunteer of the Year from the NSW Government in 2022.",
      image: "/award-feather.png",
    },
  ],
};

export const TEAM_MEMBERS_FALLBACK = [
  // Senior Leadership
  { name: "Amit Pall", role: "CEO & Founder", initials: "AP", image: "/amit-pall.webp", color: "#0A2540", order: 1 },
  { name: "Sumeet Gupta", role: "Business Head – India Operations", initials: "SG", image: "/sumeet-gupta.webp", color: "#1E4E8C", order: 2 },
  { name: "CA Parvesh Goyal", role: "Group Finance Manager", initials: "PG", image: "/parvesh-goyal.webp", color: "#1E4E8C", order: 3 },
  { name: "Siddharth Aggarwal", role: "Group Operations Manager", initials: "SA", image: "/siddharth-aggarwal.webp", color: "#1E4E8C", order: 4 },
  { name: "Kunal Roy", role: "Head of Marketing", initials: "KR", image: "/kunal-roy.webp", color: "#1E4E8C", order: 5 },
  // Executive Leadership
  { name: "Victoria Soldatova", role: "Operations Administrator", initials: "VS", image: "/victoria-soldatova.webp", color: "#5B6B7F", order: 6 },
  { name: "Himanshu Kushwaha", role: "IT Support", initials: "HK", image: "/himanshu-kushwaha.webp", color: "#5B6B7F", order: 7 },
  { name: "Anshika Garg", role: "Human Resource", initials: "AG", image: "/anshika-garg.webp", color: "#5B6B7F", order: 8 },
  { name: "Hema Rawat", role: "Junior Accountant", initials: "HR", image: "/hema-rawat.webp", color: "#5B6B7F", order: 9 },
];

export const ABOUT_VALUES_FALLBACK = [
  { order: 1, title: "Integrity above all", description: "Every recommendation, contract and project is answerable to the client's long-term interest, never the short-term win." },
  { order: 2, title: "Expertise that connects", description: "Legal, investment and development under one roof means the right specialist is never more than one conversation away." },
  { order: 3, title: "Purpose beyond profit", description: "We measure success not only in value created but in the koalas protected, the elders supported and the communities strengthened." },
];

export const AWARD_PAGES_FALLBACK = [
  {
    key: "kailash-lawyers",
    name: "Kailash Lawyers & Consultants",
    color: "#0A2540",
    frame: "aspect-square",
    items: [
      { year: "2021", title: "Parramatta Local Business Awards", note: "Winner", image: "/awards/kailash-lawyers-2021-local-business-winner.webp" },
      { year: "2022", title: "Parramatta Local Business Awards, Outstanding Professional Services", note: "Finalist", image: "/awards/kailash-lawyers-2022-parramatta-finalist-landscape.jpg" },
      { year: "2023", title: "Australian Small Business Champion Awards, Legal Services", note: "Finalist", image: "/awards/kailash-lawyers-2023-sbc-finalist.jpg" },
      { year: "2025", title: "Australian Professionals Small Business Champion Awards, Legal Services", note: "Finalist", image: "/awards/kailash-lawyers-2025-sbc-finalist.jpg" },
    ],
  },
  {
    key: "koala-invest",
    name: "Koala Invest",
    color: "#1E4E8C",
    frame: "aspect-square",
    items: [
      { year: "2021", title: "Parramatta City Local Business Awards", note: "Finalist", image: "/awards/koala-invest-2021-parramatta-finalist-landscape.jpg" },
      { year: "2022", title: "Parramatta Local Business Awards", note: "Finalist", image: "/awards/koala-invest-2022-parramatta-finalist-landscape.jpg" },
      { year: "2023", title: "Australian Small Business Champion Awards", note: "Finalist", image: "/awards/koala-invest-2023-sbc-finalist.webp" },
      { year: "2025", title: "Parramatta Local Business Awards", note: "Finalist", image: "/awards/koala-invest-2025-parramatta-finalist-landscape.jpg" },
      { year: "2026", title: "Parramatta Local Business Awards", note: "Finalist", image: "/awards/koala-invest-2026-parramatta-finalist-landscape.jpg" },
    ],
  },
  {
    key: "kuber-projects",
    name: "Kuber Projects",
    color: "#C6A15B",
    frame: "aspect-[4/5]",
    items: [
      { year: "2025", title: "PropertyGuru Asia Property Awards (Australia), Best Breakthrough Developer", note: "Winner", image: "/awards/kuber-projects-2025-best-breakthrough-developer.webp" },
      { year: "2025", title: "PropertyGuru Asia Property Awards (Australia), Best Housing Development (Western Australia), Kuber Villas, Mandurah", note: "Winner", image: "/awards/kuber-projects-2025-best-housing-development.webp" },
      { year: "2025", title: "PropertyGuru Asia Property Awards (Australia), Best Investment Housing Development, Kuber Villas, Golden Bay", note: "Winner", image: "/awards/kuber-projects-2025-best-investment-housing-development.webp" },
    ],
  },
  {
    key: "notable-recognitions",
    name: "Notable Recognitions",
    color: "#B8912F",
    frame: "aspect-square",
    items: [
      { year: "2022", title: "NSW Volunteer of the Year Award", note: "Recognition", image: "/awards/notable-2022-nsw-volunteer.jpg" },
      { year: "2025", title: "Certificate of Excellence", note: "Winner", image: "/awards/notable-2025-certificate-excellence.jpg" },
      { year: "2026", title: "Certificate of Excellence", note: "Winner", image: "/awards/notable-2026-certificate-excellence.jpg" },
    ],
  },
];