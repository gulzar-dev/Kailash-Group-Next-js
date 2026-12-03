import type { SchemaDefinition } from "@sanity";

import company from "./company";
import contact from "./contact";
import service from "./service";
import timeline from "./timeline";
import award from "./award";
import faq from "./faq";
import community from "./community";
import image from "./image";
import hero from "./hero";

export const sanitySchema = {
  types: [
    company,
    contact,
    service,
    timeline,
    award,
    faq,
    community,
    image,
    hero,
  ],
} satisfies SchemaDefinition;