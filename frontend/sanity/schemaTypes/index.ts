import type { SchemaDefinition } from "@sanity";

import company from "./company";
import contact from "./contact";
import service from "./service";
import timeline from "./timeline";
import award from "./award";
import faq from "./faq";
import communityPartner from "./communityPartner";
import image from "./image";
import hero from "./hero";
import founderQuote from "./founderQuote";
import valueMarquee from "./valueMarquee";
import awardPage from "./awardPage";

// New schema types
import teamMember from "./teamMember";
import aboutValue from "./aboutValue";
import timelineEntry from "./timelineEntry";

export const sanitySchema = {
  types: [
    company,
    contact,
    service,
    timeline,
    award,
    faq,
    communityPartner,
    image,
    hero,
    founderQuote,
    valueMarquee,
    awardPage,
    teamMember,
    aboutValue,
    timelineEntry,
  ],
} satisfies SchemaDefinition;