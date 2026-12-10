import type { SchemaDefinition } from "sanity";

import siteSettings from "./siteSettings";
import navigation from "./navigation";
import hero from "./hero";
import company from "./company";
import service from "./service";
import seoMetadata from "./seoMetadata";
import aboutSection from "./aboutSection";
import ecosystemSection from "./ecosystemSection";
import servicesSection from "./servicesSection";
import communitySection from "./communitySection";
import faqSection from "./faqSection";
import contactSection from "./contactSection";
import marqueeSection from "./marqueeSection";
import faqItem from "./faqItem";
import community from "./community";
import award from "./award";
import emailTemplate from "./emailTemplate";
import llmsContent from "./llmsContent";
import timeline from "./timeline";
import founderQuote from "./founderQuote";
import awardPage from "./awardPage";
import teamMember from "./teamMember";
import aboutValue from "./aboutValue";
import awardsSection from "./awardsSection";
import aboutPage from "./aboutPage";

export const sanitySchema = {
  types: [
    siteSettings,
    navigation,
    hero,
    company,
    service,
    seoMetadata,
    aboutSection,
    ecosystemSection,
    servicesSection,
    communitySection,
    faqSection,
    contactSection,
    marqueeSection,
    faqItem,
    community,
    award,
    emailTemplate,
    llmsContent,
    timeline,
    founderQuote,
    awardPage,
    teamMember,
    aboutValue,
    awardsSection,
    aboutPage,
  ],
} satisfies SchemaDefinition;
