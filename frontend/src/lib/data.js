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
    short: "Legal",
    tagline: "Trusted Legal Advisory across Australia.",
    intro:
      "A Parramatta-based legal practice founded by Amit Pall, providing clear, principled legal guidance with a personal touch.",
    practice: [
      "Pro Bono Services",
      "Property Law & Conveyancing",
      "Business & Commercial Law",
    ],
    body:
      "Kailash Lawyers & Consultants is committed to providing Pro Bono Services to individuals and communities in need, making legal support more accessible. We also offer personalised legal advisory to individuals and businesses, backed by professional expertise and genuine care.",
    accent: "#0A2540",
    image: IMG.legal,
    website: "https://www.kailash.com.au/",
  },
  {
    slug: "koala-invest",
    name: "Koala Invest",
    short: "Real Estate",
    tagline: "Research-led property investment.",
    intro:
      "A licensed real estate research and advisory firm focused on residential property investment for long-term wealth.",
    practice: [
      "Investment Strategy",
      "Market & Suburb Research",
      "Portfolio Advisory",
      "Buyer Representation",
    ],
    body:
      "Koala Invest guides everyday Australians toward financial success through data-driven property investment. With offices in Parramatta, NSW and Gurgaon, India, we pair rigorous research with a genuine commitment to community, adopting a koala for every client who joins the Koala Invest family.",
    accent: "#1E4E8C",
    image: IMG.apartment,
    website: "https://koalainvest.com.au/",
  },
  {
    slug: "kuber-projects",
    name: "Kuber Projects",
    short: "Develop",
    tagline: "Turning vision into Australian homes.",
    intro:
      "An end-to-end property development company specialising in low-rise density projects with strong investor returns.",
    practice: [
      "Site Acquisition",
      "Feasibility & Design",
      "Project Delivery",
      "Investor Returns",
    ],
    body:
      "Kuber Projects delivers considered, high-quality residential developments from concept to completion. Our end-to-end approach to low-rise density projects is built to maximise ROI for investors while creating homes and communities Australians are proud to live in.",
    accent: "#C6A15B",
    image: IMG.housing,
    website: "https://kuberprojects.com.au/",
  },
];

export const SERVICES = [
  {
    slug: "kailash-lawyers",
    title: "Legal Services",
    desc: "Pro Bono Services supporting those in need, alongside property, conveyancing and commercial law, delivered with integrity and a personal touch.",
    image: IMG.legal,
  },
  {
    slug: "koala-invest",
    title: "Real Estate Investment Solutions",
    desc: "Research-led advisory that turns market data into resilient, long-term property portfolios.",
    image: IMG.invest,
  },
  {
    slug: "kuber-projects",
    title: "Property Development",
    desc: "End-to-end delivery of low-rise density projects engineered for quality and return.",
    image: IMG.develop,
  },
];

export const TIMELINE = [
  { year: "2011", title: "Kailash Lawyers & Consultants", desc: "A full-service law firm established in the heart of Parramatta." },
  { year: "2015", title: "Koala Invest", desc: "Research-led property investment advisory launched to guide Australian investors." },
  { year: "2019", title: "Kuber Projects", desc: "Property development arm formed to deliver low-rise residential communities." },
  { year: "2019", title: "An Integrated Group", desc: "Legal, investment and development unite under the Kailash Group brand." },
];

export const AWARDS = [
  {
    year: "2025",
    title: "Best Breakthrough Developer",
    org: "PropertyGuru Asia Property Awards",
    sentence:
      "Kuber Projects won Best Breakthrough Developer at the PropertyGuru Asia Property Awards in 2025.",
  },
  {
    year: "2025",
    title: "Best Housing Development (WA)",
    org: "PropertyGuru Asia Property Awards",
    sentence:
      "Kuber Projects won Best Housing Development (Western Australia) at the PropertyGuru Asia Property Awards in 2025.",
  },
  {
    year: "2025",
    title: "Best Investment Housing Development",
    org: "PropertyGuru Asia Property Awards",
    sentence:
      "Kuber Projects won Best Investment Housing Development at the PropertyGuru Asia Property Awards in 2025.",
  },
  {
    year: "2022",
    title: "NSW Volunteer of the Year",
    org: "NSW Government",
    sentence:
      "Kailash Lawyers & Consultants received NSW Volunteer of the Year from the NSW Government in 2022.",
  },
];

export const FAQS = [
  {
    q: "What does Kailash Group do?",
    a: "Kailash Group is an Australian company group operating three businesses: Kailash Lawyers & Consultants (legal services), Koala Invest (property investment advisory) and Kuber Projects (property development). Together, they offer legal counsel, research-led property investment and Residential & Commercial development to clients across Australia.",
  },
  {
    q: "Which companies are part of Kailash Group?",
    a: "Kailash Group is made up of three companies: Kailash Lawyers & Consultants, Koala Invest and Kuber Projects. Each operates in a distinct discipline, law, property investment and property development, under the same group.",
  },
  {
    q: "Where does Kailash Group operate?",
    a: "Kailash Group serves clients across Australia. Its head office is in Parramatta, NSW, with Koala Invest also maintaining an office in Gurgaon, India.",
  },
  {
    q: "Who founded Kailash Group?",
    a: "Kailash Group was founded by Amit Pall, who serves as Founder & Principal. Amit Pall began his legal practice in 2008 and established Kailash Lawyers & Consultants in 2011, the first of the group's three companies.",
  },
  {
    q: "What awards has Kailash Group won?",
    a: "Kuber Projects won Best Breakthrough Developer, Best Housing Development (Western Australia) and Best Investment Housing Development at the 2025 PropertyGuru Asia Property Awards. Kailash Lawyers & Consultants has also received NSW Volunteer of the Year from the NSW Government in 2022.",
  },
  {
    q: "Does Kailash Lawyers offer pro bono services?",
    a: "Yes, Kailash Lawyers & Consultants offers pro bono legal support to clients who need it most. This sits alongside its property, conveyancing and commercial law services.",
  },
];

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
} from "@/lib/queries";

export const getCompanies = async () => {
  const data = await sanityFetch(COMPANY_QUERY);
  return Array.isArray(data) && data.length ? data : COMPANIES;
};

export const getContact = async () => {
  const data = await sanityFetch(CONTACT_QUERY);
  return data && data.length ? data[0] : CONTACT;
};

export const getServices = async () => {
  const data = await sanityFetch(SERVICES_QUERY);
  return Array.isArray(data) && data.length ? data : SERVICES;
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
  return Array.isArray(data) && data.length ? data : FAQS;
};

export const getCommunity = async () => {
  const data = await sanityFetch(COMMUNITY_QUERY);
  return Array.isArray(data) && data.length ? data : COMMUNITY;
};

export const getHero = async () => {
  const data = await sanityFetch(HERO_QUERY);
  return Array.isArray(data) && data.length ? data : HERO;
};

// New loaders for the newly created Sanity types, each falling back to
// hardcoded data so the site keeps working without Sanity.

export const getFounderQuote = async () => {
  const data = await sanityFetch(FOUNDERQUOTE_QUERY);
  return data ? data : FOUNDERQUOTE_FALLBACK;
};

export const getValueMarquee = async () => {
  const data = await sanityFetch(VALUEMARQUEE_QUERY);
  if (data && Array.isArray(data.items) && data.items.length) return data.items;
  return VALUEMARQUEE_FALLBACK;
};

export const getAwardPage = async () => {
  const data = await sanityFetch(AWARDPAGE_QUERY);
  return data ? data : AWARDPAGE_FALLBACK;
};

// ---- Sanity type fallbacks (hardcoded defaults used when Sanity is empty/unavailable) ----

export const FOUNDERQUOTE_FALLBACK = {
  quote: "&ldquo;Integrity, expertise and purpose, that's the standard we hold ourselves to, every single time.&rdquo;",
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
  "Best Housing Development \u2013 WA",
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
