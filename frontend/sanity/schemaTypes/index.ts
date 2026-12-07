import type { SchemaDefinition } from "sanity";

import siteSettings from "./siteSettings";
import navigation from "./navigation";
import hero from "./hero";
import company from "./company";
import service from "./service";
import pageContent from "./pageContent";
import seoMetadata from "./seoMetadata";
import linkedinPost from "./linkedinPost";
import aboutSection from "./aboutSection";
import ecosystemSection from "./ecosystemSection";
import servicesSection from "./servicesSection";
import communitySection from "./communitySection";
import faqSection from "./faqSection";
import contactSection from "./contactSection";
import marqueeSection from "./marqueeSection";
import timelineEntry from "./timelineEntry";
import faqItem from "./faqItem";
import communityPartner from "./communityPartner";
import community from "./community";
import award from "./award";
import emailTemplate from "./emailTemplate";
import llmsContent from "./llmsContent";
import contact from "./contact";
import timeline from "./timeline";
import faq from "./faq";
import founderQuote from "./founderQuote";
import valueMarquee from "./valueMarquee";
import awardPage from "./awardPage";
import teamMember from "./teamMember";
import aboutValue from "./aboutValue";

export const sanitySchema = {
  types: [
    siteSettings,
    navigation,
    hero,
    company,
    service,
    pageContent,
    seoMetadata,
    linkedinPost,
    aboutSection,
    ecosystemSection,
    servicesSection,
    communitySection,
    faqSection,
    contactSection,
    marqueeSection,
    timelineEntry,
    faqItem,
    communityPartner,
    community,
    award,
    emailTemplate,
    llmsContent,
    contact,
    timeline,
    faq,
    founderQuote,
    valueMarquee,
    awardPage,
    teamMember,
    aboutValue,
  ],
} satisfies SchemaDefinition;
